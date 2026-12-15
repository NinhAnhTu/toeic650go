"""Chuẩn hóa chữ để so script với phần máy nhận dạng, và ước lượng số âm tiết."""
import re

ONES = ('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen '
        'sixteen seventeen eighteen nineteen').split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
NUM = {w: i for i, w in enumerate(ONES)} | {w: (i + 2) * 10 for i, w in enumerate(TENS)}


def words(s):
    s = s.lower().replace('é', 'e').replace('’', "'")
    s = re.sub(r'\$(\d+)', r'\1 dollars', s).replace('%', ' percent').replace('-', ' ')
    s = re.sub(r'\b(miz|miss|mrs|ms)\b', 'ms', s)
    for a, b in (('website', 'web site'), ('programme', 'program'), ('harbour', 'harbor'), ('a.m.', 'am')):
        s = s.replace(a, b)
    s = re.sub(r'(\d+)[:.](\d\d)', r'\1 \2', s)
    out = [str(NUM[w]) if w in NUM else w for w in re.findall(r"[a-z0-9]+", s.replace("'", ''))]
    merged = []
    for w in out:  # 85 = 80 5, 100 = 1 hundred
        if w == 'hundred' and merged and merged[-1].isdigit():
            merged[-1] = str(int(merged[-1]) * 100)
        elif w.isdigit() and int(w) < 10 and merged and merged[-1] in {'20', '30', '40', '50', '60', '70', '80', '90'}:
            merged[-1] = str(int(merged[-1]) + int(w))
        else:
            merged.append(w)
    return merged


# Nghe giống hệt nhau nên máy nhận dạng hay lẫn, người nghe thì không bị ảnh hưởng
SAME_SOUND = {'know': 'no', 'email': 'e mail', 'emails': 'e mails'}


def same(script, heard):
    key = lambda s: ''.join(SAME_SOUND.get(w, w) for w in words(s)).replace(' ', '')
    return key(script) == key(heard)


def syllables(text):
    n = 0
    for w in re.findall(r"[a-z]+|\d", text.lower().replace('é', 'e')):
        c = len(re.findall(r'[aeiouy]+', w))
        if c > 1 and re.search(r'[^aeiouyl]e$|[^aeioutdy]ed$|[^aeiouscxzh]es$', w):
            c -= 1
        n += max(1, c)
    return n
