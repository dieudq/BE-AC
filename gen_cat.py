import requests
import json
import os

api_key = os.environ.get('OPENAI_API_KEY')
url = 'https://api.openai.com/v1/images/generations'

headers = {
    'Authorization': f'Bearer {api_key}',
    'Content-Type': 'application/json'
}

payload = {
    'model': 'dall-e-3',
    'prompt': 'a lucky cat (mèo thần tài), vibrant colors, sitting upright, waving paw, traditional Asian style, cheerful expression, surrounded by gold coins and fortune symbols, detailed illustration',
    'n': 1,
    'size': '1024x1024'
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()

if 'data' in data and len(data['data']) > 0:
    image_url = data['data'][0]['url']
    print(f"Ảnh mèo của bạn: {image_url}")
else:
    print("Lỗi:", json.dumps(data, indent=2))
