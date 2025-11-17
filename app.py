from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
from urllib.parse import urlparse
import re

app = Flask(__name__)
CORS(app)

def extract_text_from_html(html_content):
    """HTMLから本文テキストを抽出"""
    soup = BeautifulSoup(html_content, 'html.parser')

    # スクリプトやスタイルタグを除去
    for script in soup(['script', 'style', 'nav', 'footer', 'header']):
        script.decompose()

    # テキストを取得
    text = soup.get_text()

    # 空白を整理
    lines = (line.strip() for line in text.splitlines())
    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
    text = ' '.join(chunk for chunk in chunks if chunk)

    # 最初の500文字を返す
    return text[:500] + "..." if len(text) > 500 else text

def get_url_summary(url):
    """URLから情報を取得してまとめる"""
    try:
        # URLが正しい形式か確認
        if not url.startswith(('http://', 'https://')):
            url = 'https://' + url

        # リクエストを送信
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()

        # BeautifulSoupでHTMLを解析
        soup = BeautifulSoup(response.content, 'html.parser')

        # タイトルを取得
        title = soup.find('title')
        title = title.get_text().strip() if title else 'タイトルなし'

        # メタディスクリプションを取得
        meta_desc = soup.find('meta', attrs={'name': 'description'})
        if not meta_desc:
            meta_desc = soup.find('meta', attrs={'property': 'og:description'})
        description = meta_desc.get('content', 'ディスクリプションなし') if meta_desc else 'ディスクリプションなし'

        # 本文を取得
        content = extract_text_from_html(str(soup))

        # ドメイン名を取得
        domain = urlparse(url).netloc

        return {
            'success': True,
            'url': url,
            'domain': domain,
            'title': title,
            'description': description,
            'content': content,
            'status_code': response.status_code
        }

    except requests.exceptions.RequestException as e:
        return {
            'success': False,
            'error': f'リクエストエラー: {str(e)}'
        }
    except Exception as e:
        return {
            'success': False,
            'error': f'エラー: {str(e)}'
        }

@app.route('/')
def index():
    """メインページ"""
    return render_template('index.html')

@app.route('/api/summarize', methods=['POST'])
def summarize():
    """URL情報を取得するAPIエンドポイント"""
    data = request.get_json()
    url = data.get('url', '').strip()

    if not url:
        return jsonify({'success': False, 'error': 'URLを入力してください'}), 400

    result = get_url_summary(url)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
