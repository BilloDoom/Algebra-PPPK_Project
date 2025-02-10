import os
import time
import re
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
DOWNLOAD_CACHE_FILE = os.path.join(DATA_DIR, "tcga_download_links.txt")

TCGA_HUB_URL = "https://xenabrowser.net/datapages/?hub=https://tcga.xenahubs.net:443"
BASE_DOWNLOAD_URL = "https://tcga-xena-hub.s3.us-east-1.amazonaws.com/download/TCGA.{}.sampleMap%2FHiSeqV2_PANCAN.gz"

os.makedirs(DATA_DIR, exist_ok=True)

def fetch_tcga_links():
    print("Scrape started...")

    options = Options()
    options.add_argument("--headless")
    options.add_argument("--disable-gpu")
    options.add_argument("--no-sandbox")

    service = Service(ChromeDriverManager().install())
    driver = webdriver.Chrome(service=service, options=options)

    print("Fetching TCGA data links...")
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
    if os.path.exists(DOWNLOAD_CACHE_FILE):
        cnt = input("File already exists, scraping will overwrite the file\nDo you wish to continue(y/n): ")

    cnt = cnt.lower()

    if cnt == "y":
        if os.path.exists(DOWNLOAD_CACHE_FILE):
            os.remove(DOWNLOAD_CACHE_FILE)
            print("Cache deleted.\n")

        parent_links = fetch_tcga_links()

        download_links = []
        for link in parent_links:
            cohort_code = extract_cohort_code(link)
            if cohort_code:
                download_url = BASE_DOWNLOAD_URL.format(cohort_code)
                download_links.append(f"{cohort_code}: {download_url}")

        with open(DOWNLOAD_CACHE_FILE, "w") as file:
            for entry in download_links:
                file.write(entry + "\n")

        print("\nDownload links have been cached in 'data/tcga_download_links.txt':")
        for entry in download_links:
            print(entry)
