import os
import time
import re
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
GENE_EXPRESSION_FILE = os.path.join(DATA_DIR, "tcga_download_links.txt")
SURVIVAL_DATA_FILE = os.path.join(DATA_DIR, "survival_data_download_links.txt")

TCGA_HUB_URL = "https://xenabrowser.net/datapages/?hub=https://tcga.xenahubs.net:443"
BASE_GENE_EXPRESSION_URL = "https://tcga-xena-hub.s3.us-east-1.amazonaws.com/download/TCGA.{}.sampleMap%2FHiSeqV2_PANCAN.gz"
BASE_SURVIVAL_URL = "https://tcga-xena-hub.s3.us-east-1.amazonaws.com/download/survival%2F{}_survival.txt"

os.makedirs(DATA_DIR, exist_ok=True)

def fetch_tcga_links():
    print("Scraping TCGA data links...")

    options = Options()
    options.add_argument("--headless")
    options.add_argument("--disable-gpu")
    options.add_argument("--no-sandbox")

    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)

    driver.get(TCGA_HUB_URL)
    time.sleep(5)

    links = driver.find_elements(By.TAG_NAME, "a")
    tcga_links = [link.get_attribute("href") for link in links if link.get_attribute("href") and "TCGA" in link.get_attribute("href")]

    driver.quit()
    return list(set(tcga_links))

def extract_cohort_code(url):
    match = re.search(r"\((.*?)\)", url)
    return match.group(1) if match else None

if __name__ == "__main__":
    for file_path, file_desc in [(GENE_EXPRESSION_FILE, "gene expression"), (SURVIVAL_DATA_FILE, "clinical survival")]:
        if os.path.exists(file_path):
            cnt = input(f"{file_desc.capitalize()} download file already exists, executing the scaraper will overwrite the existing file.\nDo you want to continue(y/n): ").strip().lower()
            if cnt == "y":
                os.remove(file_path)
                print(f"Old {file_desc} download file deleted.")

    parent_links = fetch_tcga_links()

    gene_expression_links = []
    survival_links = []

    for link in parent_links:
        cohort_code = extract_cohort_code(link)
        if cohort_code:
            gene_expression_links.append(f"{cohort_code}: {BASE_GENE_EXPRESSION_URL.format(cohort_code)}")

            survival_links.append(f"{cohort_code}: {BASE_SURVIVAL_URL.format(cohort_code)}")

    if gene_expression_links:
        with open(GENE_EXPRESSION_FILE, "w") as file:
            for entry in gene_expression_links:
                file.write(entry + "\n")
        print("\nGene expression download links saved to 'data/tcga_download_links.txt'")

    if survival_links:
        with open(SURVIVAL_DATA_FILE, "w") as file:
            for entry in survival_links:
                file.write(entry + "\n")
        print("\nClinical survival data links saved to 'data/survival_data_download_links.txt'")

    print("\nSample Gene Expression Link:")
    print(gene_expression_links[0] if gene_expression_links else "No links found.")

    print("\nSample Clinical Survival Link:")
    print(survival_links[0] if survival_links else "No links found.")
