"""Build the public, offline chapter index. Requires only Python 3."""
import json
import re
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def collect(root):
    catalog = (root / 'catalog.js').read_text(encoding='utf-8')
    chapters = []
    for file in sorted(root.glob('learn-*/*.md')):
        if file.name.startswith('.') or file.name.endswith('.local.md'):
            continue
        topic = file.parent.name[len('learn-'):]
        if not re.fullmatch(r'[A-Za-z0-9_-]+', topic) or f"['{topic}'," not in catalog:
            raise ValueError(f'请先在 catalog.js 注册专题 {topic}')
        title, _, body = file.read_text(encoding='utf-8-sig').partition('\n')
        if not title.startswith('# ') or not title[2:].strip() or not body.strip():
            raise ValueError(f'{file.name} 需要以 # 标题 开头，并包含正文')
        chapter = dict(topic=topic, id=topic + '-' + file.stem.encode().hex(),
                       title=title[2:].strip(), body=body.strip())
        # Reserve space before loading diagrams so links below them stay aligned.
        for path in re.findall(r'^!\[[^\]]+\]\((images/[\w-]+\.png)\)$', body, re.M):
            with (file.parent / path).open('rb') as png:
                header = png.read(24)
            if not header.startswith(b'\x89PNG\r\n\x1a\n'):
                raise ValueError(f'{path} 不是 PNG 文件')
            chapter.setdefault('images', {})[path] = struct.unpack('>II', header[16:24])
        chapters.append(chapter)
    return chapters


if __name__ == '__main__':
    data = json.dumps(collect(ROOT), ensure_ascii=False, indent=2)
    (ROOT / 'chapters.js').write_text(
        '// 由 build.py 从各专题的 Markdown 文件生成。\n'
        f'const chapters = {data};\n', encoding='utf-8')
