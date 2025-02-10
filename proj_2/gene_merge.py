from minio import Minio
import pandas as pd
import gzip
import io
import os

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
SURVIVAL_FILE = os.path.join(DATA_DIR, "TCGA_clinical_survival_data.tsv")

MINIO_URL = "localhost:9000"
MINIO_ACCESS_KEY = "minioadmin"
MINIO_SECRET_KEY = "minioadmin"
BUCKET_NAME = "chicken-bucket"

client = Minio(MINIO_URL, access_key=MINIO_ACCESS_KEY, secret_key=MINIO_SECRET_KEY, secure=False)

if not os.path.exists(SURVIVAL_FILE):
    print("TCGA_clinical_survival_data.tsv not found!")
    exit()

print("\nFetching data from MinIO...")
objects = client.list_objects(BUCKET_NAME, prefix="", recursive=True)
gene_files = [obj.object_name for obj in objects if obj.object_name.endswith(".tsv.gz")]
print("Data fetched!")
print(f"Number of fetched records {len(gene_files)}\n")

clinical_df = pd.read_csv(SURVIVAL_FILE, sep="\t", usecols=["bcr_patient_barcode", "DSS", "OS", "clinical_stage"])

merged_dfs = []
cnt = 1

for file in gene_files:
    print(f"Processing {file} ({cnt}/{len(gene_files)})...")
    cnt += 1

    gene_obj = client.get_object(BUCKET_NAME, file)
    with gzip.GzipFile(fileobj=io.BytesIO(gene_obj.read()), mode='r') as f:
        gene_df = pd.read_csv(io.StringIO(f.read().decode("utf-8")), sep="\t")

    gene_df = gene_df.set_index("sample").transpose().reset_index()
    gene_df.rename(columns={"index": "bcr_patient_barcode"}, inplace=True)

    gene_df["bcr_patient_barcode"] = gene_df["bcr_patient_barcode"].str[:12]

    merged_df = pd.merge(clinical_df, gene_df, on="bcr_patient_barcode", how="inner")
    merged_dfs.append(merged_df)

final_df = pd.concat(merged_dfs, ignore_index=True)

output_filename = "_merged_gene_clinical_data.tsv"
csv_buffer = io.StringIO()
final_df.to_csv(csv_buffer, sep="\t", index=False)

client.put_object(
    BUCKET_NAME,
    output_filename,
    io.BytesIO(csv_buffer.getvalue().encode("utf-8")),
    length=len(csv_buffer.getvalue().encode("utf-8")),
    content_type="text/tab-separated-values"
)

print("Merged file uploaded to MinIO:", output_filename)
