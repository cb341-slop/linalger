from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.chrome.options import Options
import time

def test_matrix_app():
    # Setup Chrome options
    chrome_options = Options()
    chrome_options.add_argument("--headless")  # Run in headless mode
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_experimental_option('useAutomationExtension', False)
    chrome_options.add_experimental_option("excludeSwitches", ["enable-automation"])
    
    # Enable logging
    chrome_options.set_capability('goog:loggingPrefs', {'browser': 'ALL'})
    
    driver = webdriver.Chrome(options=chrome_options)
    
    try:
        print("🔍 Starting Selenium test...")
        
        # Navigate to the application
        driver.get("http://localhost:3000")
        print("✅ Page loaded")
        
        # Wait for page to load
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.TAG_NAME, "h1"))
        )
        
        # Wait a bit for JavaScript to execute
        time.sleep(2)
        
        # Get browser console logs
        logs = driver.get_log('browser')
        print("\n📝 Browser console logs:")
        for log in logs:
            if log['level'] in ['INFO', 'DEBUG']:
                print(f"   {log['level']}: {log['message']}")
            elif log['level'] in ['SEVERE', 'WARNING']:
                print(f"   ⚠️ {log['level']}: {log['message']}")
        
        # Check page title
        title = driver.find_element(By.TAG_NAME, "h1").text
        print(f"\n📝 Page title: {title}")
        
        # Check for matrix containers
        matrix_containers = driver.find_elements(By.CLASS_NAME, "matrix-wrapper")
        print(f"🔢 Found {len(matrix_containers)} matrix wrappers")
        
        # Check for matrix displays (LaTeX rendered matrices)
        matrix_displays = driver.find_elements(By.CLASS_NAME, "matrix-display")
        print(f"📊 Found {len(matrix_displays)} matrix displays")
        
        # Check for input matrix
        input_matrix = driver.find_elements(By.ID, "resultMatrix")
        print(f"📝 Found {len(input_matrix)} result matrix containers")
        
        if input_matrix:
            result_html = input_matrix[0].get_attribute("innerHTML")
            print(f"📋 Result matrix HTML: {result_html[:300]}...")
        
        # Check for input fields
        input_fields = driver.find_elements(By.CLASS_NAME, "matrix-cell")
        print(f"🔤 Found {len(input_fields)} input fields")
        
        # Check if input fields are actually input elements
        actual_inputs = driver.find_elements(By.CSS_SELECTOR, "input.matrix-cell")
        print(f"⌨️ Found {len(actual_inputs)} actual input elements")
        
        # Check for operators
        operators = driver.find_elements(By.CLASS_NAME, "operator")
        print(f"➕ Found {len(operators)} operators")
        for i, op in enumerate(operators):
            print(f"   Operator {i+1}: '{op.text}'")
        
        # Test if we can interact with input fields
        if actual_inputs:
            print(f"\n🧪 Testing input interaction with {len(actual_inputs)} inputs...")
            for i, input_elem in enumerate(actual_inputs[:4]):  # Test first 4
                try:
                    input_elem.click()
                    input_elem.clear()
                    input_elem.send_keys(str(i + 1))
                    value = input_elem.get_attribute("value")
                    print(f"   Input {i+1}: Successfully entered value: {value}")
                except Exception as e:
                    print(f"   Input {i+1}: Failed to interact: {e}")
        
        # Wait for MathJax to potentially render
        print("\n⏳ Waiting for MathJax rendering...")
        time.sleep(2)
        
        # Get console logs again after waiting
        logs = driver.get_log('browser')
        if logs:
            print("\n📝 Additional console logs after wait:")
            for log in logs:
                if log['level'] in ['INFO', 'DEBUG']:
                    print(f"   {log['level']}: {log['message']}")
                elif log['level'] in ['SEVERE', 'WARNING']:
                    print(f"   ⚠️ {log['level']}: {log['message']}")
        
        # Check for MathJax elements
        mathjax_elements = driver.find_elements(By.CSS_SELECTOR, "[data-mathml], .MathJax, mjx-container")
        print(f"\n🧮 Found {len(mathjax_elements)} MathJax elements")
        
        # Final count of input fields
        final_inputs = driver.find_elements(By.CSS_SELECTOR, "input.matrix-cell")
        print(f"\n🔢 Final count: {len(final_inputs)} input fields")
            
    except Exception as e:
        print(f"❌ Test failed with error: {e}")
        import traceback
        traceback.print_exc()
        
    finally:
        driver.quit()
        print("🏁 Test completed")

if __name__ == "__main__":
    test_matrix_app() 
