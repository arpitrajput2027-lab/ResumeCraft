import os
from playwright.async_api import async_playwright

async def render_resume_to_pdf(url: str, output_path: str):
    """
    Navigates to the resume preview URL and renders it to a PDF file.
    """
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        # Navigate to the frontend resume preview URL
        # We assume the frontend is running on localhost:3000
        await page.goto(url, wait_until="networkidle")
        
        # Give a small buffer for any web fonts to finish rendering
        await page.wait_for_timeout(1000) 
        
        # Generate PDF
        await page.pdf(
            path=output_path,
            format="A4",
            print_background=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}
        )
        
        await browser.close()
        
    return output_path
