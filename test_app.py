#!/usr/bin/env python
"""簡単なテストスクリプト"""

import sys
sys.path.insert(0, '/home/user/-0621')

from app import get_url_summary

# テスト用のURL
test_url = "https://www.example.com"

print(f"Testing URL: {test_url}")
print("-" * 50)

result = get_url_summary(test_url)

if result['success']:
    print("Success!")
    print(f"Domain: {result['domain']}")
    print(f"Title: {result['title']}")
    print(f"Description: {result['description'][:100]}...")
    print(f"Content preview: {result['content'][:100]}...")
else:
    print(f"Error: {result['error']}")
