import json,re,statistics,collections,sys
rows=json.load(open(sys.argv[1],encoding='utf-8'))
by=collections.defaultdict(list)
for r in rows: by[r['channel']].append(r)
NAMES=['trần hưng đạo','hưng đạo','lý thường kiệt','quang trung','nguyễn huệ','lê lợi','ngô quyền','gia long','nguyễn ánh','lê long đĩnh','trần thủ độ','hồ quý ly','lý công uẩn','đinh bộ lĩnh','đinh tiên hoàng','lê đại hành','lê hoàn','minh mạng','minh mệnh','tự đức','bảo đại','võ nguyên giáp','hai bà trưng','bà triệu','nguyễn trãi','lê thánh tông','trần nhân tông','phan bội châu','hồ chí minh','bác hồ','hàn tín','tào tháo','lưu bị','gia cát lượng','tần thủy hoàng','tần thuỷ hoàng','napoleon','thành cát tư hãn','võ tắc thiên','chu nguyên chương','lý chiêu hoàng','trần quốc toản','phạm ngũ lão','yết kiêu','nguyễn trung trực','trương định','lê văn duyệt','nguyễn du','chu văn an','mạc đăng dung','trịnh kiểm','nguyễn hoàng','hitler','stalin','khang hy','càn long','hạng vũ','lưu bang','tư mã ý','quan vũ','nhạc phi','bạch khởi','alexander','caesar','ngô đình diệm','nguyễn văn thiệu','tôn thất thuyết','hàm nghi','duy tân','thành thái','khải định','lê chiêu thống','nguyễn nhạc','trần cảnh','trần thái tông','lý thái tổ','lý nhân tông','lê thái tổ','an dương vương','triệu đà','mai thúc loan','phùng hưng','khúc thừa dụ','dương đình nghệ','kiều công tiễn','nguyễn thị bình','lê đức thọ','phạm xuân ẩn','tạ đình đề','kim đồng','võ thị sáu','nguyễn văn trỗi','lý tự trọng']
def cat(t):
    s=t.lower()
    if re.search(r'\btop\s*\d+|xếp hạng|\b\d+\s+(vị|ông|bà|trận|người|danh|vua|triều|cuộc|nữ|câu|sự|điều|bí|kỳ|vụ|thanh|loại|vũ|đội|lý do|chiến|tướng|nhân|hoàng|hậu|công|đế|anh|thiên|nhà|quốc|thành|di|lăng|đại)\b', s): return 'TOP / XẾP HẠNG'
    if re.search(r'\bnhất\b', s) and re.search(r'là ai|ông vua|vị vua|vị tướng|người|bà|ông|triều đại', s): return 'AI LÀ NHẤT (1 người)'
    if re.search(r'cuộc đời|tiểu sử|thân thế|sự nghiệp|là ai|chân dung|phần \d|tập \d', s) or any(n in s for n in NAMES): return 'NHÂN VẬT'
    if re.search(r'trận|chiến dịch|kháng chiến|chiến tranh|đại chiến|xâm lược|khởi nghĩa|hải chiến', s): return 'TRẬN ĐÁNH / CHIẾN TRANH'
    if re.search(r'tóm tắt|toàn cảnh|\bfull\b|\d{3,4}\s*năm|triều đại|các đời', s): return 'TÓM TẮT GIAI ĐOẠN'
    if re.search(r'bí ẩn|bí mật|sự thật|hóa ra|hoá ra|góc khuất|tại sao|vì sao|nguồn gốc|thế nào', s): return 'BÍ ẨN / NGUỒN GỐC'
    return 'KHÁC'
out=[]
skip={'Dấu ấn Lịch sử Việt Nam'}
for ch,vs in by.items():
    if len(vs)<20 or ch in skip: continue
    med=statistics.median(v['views'] for v in vs)
    for v in vs:
        out.append(dict(v, mult=v['views']/med if med else 0, cat=cat(v['title']), med=med))
json.dump(out,open('scored.json','w',encoding='utf-8'),ensure_ascii=False)
agg=collections.defaultdict(list)
for o in out: agg[o['cat']].append(o)
print(f"{len(out)} video dài, {len({o['channel'] for o in out})} kênh\n")
print(f"{'kiểu':26s} {'số video':>8s} {'x trung vị':>10s} {'% vượt 3x':>9s} {'% dưới 0.5x':>11s}")
for c,L in sorted(agg.items(), key=lambda kv:-statistics.median(o['mult'] for o in kv[1])):
    m=statistics.median(o['mult'] for o in L); p3=sum(o['mult']>=3 for o in L)/len(L)*100; p05=sum(o['mult']<0.5 for o in L)/len(L)*100
    print(f"{c:26s} {len(L):8d} {m:10.2f} {p3:8.0f}% {p05:10.0f}%")
print()
buck=[(0,10,'3-10 phút'),(10,20,'10-20 phút'),(20,40,'20-40 phút'),(40,90,'40-90 phút'),(90,999,'trên 90 phút')]
print('độ dài')
for a,b,n in buck:
    L=[o for o in out if a*60<=(o['duration'] or 0)<b*60]
    if L: print(f"  {n:12s} {len(L):4d} video  x trung vị {statistics.median(o['mult'] for o in L):.2f}  vượt 3x {sum(o['mult']>=3 for o in L)/len(L)*100:.0f}%")
for c in ['TOP / XẾP HẠNG','AI LÀ NHẤT (1 người)','NHÂN VẬT']:
    print(f"\n== {c}: 12 video vượt mức kênh nhiều nhất")
    for o in sorted(agg[c], key=lambda o:-o['mult'])[:12]:
        print(f"  {o['mult']:6.1f}x {o['views']:>9,} | {o['channel'][:18]:18s} | {int((o['duration'] or 0)/60):3d}p | {o['title'][:85]}")
