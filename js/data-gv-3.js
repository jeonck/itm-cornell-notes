/* IT관리 코넬 노트 데이터 (gv3) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "gv-it-cost",
 "s": "gv",
 "area": "소싱·서비스 수준",
 "title": "IT 비용 관리와 FinOps·TBM",
 "kw": [
  "CAPEX·OPEX",
  "Run·Grow·Transform",
  "TBM 분류 체계",
  "FinOps 6원칙",
  "Inform·Optimize·Operate",
  "FOCUS",
  "단위 경제성",
  "약정 할인"
 ],
 "cues": [
  [
   "IT 비용을 CAPEX·OPEX와 Run·Grow·Transform으로 나누는 이유는?",
   "CAPEX·OPEX는 회계 처리(자산화·감가상각 vs 당기 비용) 관점, Run·Grow·Transform은 투자 목적(현상 유지·성장·변혁) 관점이다. 클라우드 전환은 CAPEX를 OPEX로 옮기지만 총액을 줄여 주지는 않으므로, 경영진에는 \"Run 비중을 줄여 Transform 여력을 만든다\"는 목적 축으로 보고해야 한다."
  ],
  [
   "TBM 분류 체계(Taxonomy)의 4계층과 쓰임새는?",
   "① 기술 비용 풀(무엇을 샀나: 인건비·SW·클라우드) ② 기술 자원 타워(기능: 컴퓨트·스토리지·네트워크) ③ 기술 솔루션(제공하는 제품·서비스) ④ 기술 소비자(사용 조직). 총계정원장 비용을 공통 언어로 바꿔 서비스 단가와 쇼백·차지백, 벤치마킹을 가능하게 한다. 현재판은 5.0.1(2025.7)이다."
  ],
  [
   "FinOps의 6원칙과 3단계를 쓰시오.",
   "원칙: ① 팀 협업 ② 비즈니스 가치가 기술 결정을 이끈다 ③ 모두가 자기 기술 사용에 책임 ④ FinOps 데이터는 접근 가능·적시·정확 ⑤ FinOps는 중앙에서 지원(enable) ⑥ 클라우드 변동 비용 모델 활용. 단계: Inform(가시성·배분) → Optimize(요율·사용량 최적화) → Operate(정책·자동화·지속 운영)의 반복."
  ],
  [
   "FinOps Framework 2025 개정의 핵심(Scopes, Cloud+)은?",
   "FinOps 대상을 퍼블릭 클라우드에서 SaaS·데이터센터 등 기술 지출 전반(Cloud+)으로 넓히고, 이를 적용 범위 단위인 Scope로 정의했다(초기 Scope: Public Cloud, SaaS, Data Center). 원칙 문구도 2019년 이후 처음 바뀌어 cloud가 technology로, \"중앙 팀이 주도\"가 \"중앙에서 지원\"으로 바뀌었다."
  ],
  [
   "요율 최적화와 사용량 최적화의 차이와 순서는?",
   "사용량 최적화는 쓰지 않는 자원 제거·라이트사이징·스케줄링으로 수요 자체를 줄이고, 요율 최적화는 예약·약정 할인·스팟으로 단가를 낮춘다. 낭비를 먼저 걷어 내지 않고 약정을 사면 낭비까지 장기 고정되므로, 보통 사용량을 안정시킨 뒤 기저 부하(base load)에 약정을 건다."
  ],
  [
   "약정 할인의 최적 약정량을 정하는 한계 분석 규칙은?",
   "약정 1단위를 늘리면 매시간 약정 단가 CM을 내고, 사용량이 그 수준 이상인 시간에만 온디맨드 단가 OD를 아낀다. 따라서 P(사용량 ≥ c) ≥ CM/OD 를 만족하는 최대 c가 최적이다. 할인율 40%(CM/OD=0.6)라면 60% 이상의 시간에 쓰이는 수준까지만 약정한다."
  ]
 ],
 "notes": "## 1. 개념 — 왜 IT 비용 관리가 다시 중요해졌나\n- 온프레미스 시대 IT 비용은 연 1회 예산·구매로 통제됐다. 클라우드는 엔지니어가 API 한 번으로 구매자가 되는 **분산·변동 비용** 구조라, 통제 지점이 구매 부서에서 엔지니어링 현장으로 옮겨 갔다.\n- 분류 축 두 가지: **CAPEX·OPEX**(회계: 자산화 vs 당기 비용)와 **Run·Grow·Transform**(목적: 유지·성장·변혁). 클라우드 전환은 CAPEX→OPEX 이동이지 자동 절감이 아니다.\n- 고정비→변동비 전환의 득실: 초기 투자·과잉 설비 위험은 줄지만, 사용량에 비례해 비용이 무한히 커질 수 있고 예측이 어려워진다.\n\n## 2. TBM과 FinOps\n### TBM 분류 체계(Taxonomy 5.0.1, 2025.7)\n| 계층 | 질문 | 예 |\n|---|---|---|\n| 기술 비용 풀 | 무엇을 샀나 | 인건비, SW 라이선스, 클라우드, 외주 |\n| 기술 자원 타워 | 어떤 기능인가 | 컴퓨트, 스토리지, 네트워크, 엔드유저 |\n| 기술 솔루션 | 무엇을 제공하나 | 결제 서비스, 사내 메신저, 데이터 플랫폼 |\n| 기술 소비자 | 누가 쓰나 | 사업부, 제품 팀, 고객 |\n- 총계정원장 비용을 위 계층으로 흘려 보내 서비스 단가·쇼백(보여 주기)·차지백(실제 청구)·벤치마킹을 가능하게 한다.\n\n### FinOps Framework(FinOps Foundation)\n- **6원칙**: 협업 / 비즈니스 가치가 기술 결정을 이끔 / 모두가 기술 사용에 책임 / 데이터는 접근 가능·적시·정확 / 중앙에서 지원 / 클라우드 변동 비용 모델 활용.\n- **3단계**: Inform → Optimize → Operate 반복. **4도메인 22역량**(사용량·비용 이해, 비즈니스 가치 정량화, 사용량·비용 최적화, FinOps 실무 관리). 성숙도는 Crawl·Walk·Run.\n- **2025 개정**: 대상을 Cloud+로 확장하고 **Scope**(Public Cloud, SaaS, Data Center로 시작, AI·라이선스 등은 조직이 정의)를 도입.\n- **FOCUS**: 클라우드·SaaS 청구 데이터를 공통 스키마로 맞추는 명세. 1.3(2025.12)에서 계약 약정 데이터셋·공유 비용 분할 컬럼, 1.5(2026.12 비준)에서 AI 모델·토큰 유형별 과금 속성과 요청자(Principal) 귀속 컬럼이 추가됐다.\n\n| 구분 | TBM | FinOps | 전통 ITFM |\n|---|---|---|---|\n| 초점 | 전체 IT 비용의 가치 투명성 | 가변 기술 지출의 실시간 최적화 | 예산·회계 통제 |\n| 주기 | 월·분기 | 일·시간 단위 | 연간 |\n| 주체 | CIO·재무 | 엔지니어·재무·제품 협업 | 재무 |\n| 데이터 | 원장·자산·인력 | 청구 데이터(FOCUS) | 원장 |\n\n## 3. 실행 예시 — 요율 최적화(약정량 결정)\n~~~python\n# 가상의 예: 하루 24시간 vCPU 사용량 프로필, 온디맨드 1.0/vCPU·h, 1년 약정 0.6(40% 할인)\nusage = [40]*7 + [70]*3 + [100]*8 + [70]*4 + [50]*2\nOD, CM = 1.0, 0.6\n\ndef daily_cost(commit):\n    # 약정분은 쓰든 안 쓰든 지불, 초과분만 온디맨드\n    return sum(commit * CM + max(u - commit, 0) * OD for u in usage)\n\nfor c in (0, 40, 50, 70, 100):\n    used = sum(min(u, c) for u in usage)\n    util = used / (c * 24) if c else 0          # 약정 활용률\n    cover = used / sum(usage)                    # 약정 커버리지\n    print(c, round(daily_cost(c), 1), f'활용률 {util:.0%}', f'커버리지 {cover:.0%}')\n# → 0 1670.0 활용률 0% 커버리지 0%\n# → 40 1286.0 활용률 100% 커버리지 57%\n# → 50 1260.0 활용률 94% 커버리지 68%\n# → 70 1248.0 활용률 85% 커버리지 86%\n# → 100 1440.0 활용률 70% 커버리지 100%\n\nbest = min(range(0, 101), key=daily_cost)\n# 한계 분석: 약정 1단위 추가 비용 CM, 절감 OD × P(사용량 ≥ c) → P(u ≥ c) ≥ CM/OD 인 최대 c\nrule = max(c for c in range(101) if sum(u >= c for u in usage) / 24 >= CM / OD)\nprint('최적 약정', best, '한계분석', rule)   # → 최적 약정 70 한계분석 70\nassert best == rule\n~~~\n- 활용률 100%(약정 40)가 최적이 아니다. 활용률과 커버리지를 함께 보고, 할인율이 클수록 더 높게 약정한다.\n\n## 4. 실행 예시 — 배분(쇼백)과 단위 경제성\n~~~python\n# 가상의 예: 공유 쿠버네티스 클러스터 월 비용을 팀별로 배분(쇼백)하고 단위 경제성 계산\ncluster_cost = 30000.0          # 노드·컨트롤 플레인 월 비용\nshared_cost = 6000.0            # 관측·보안·플랫폼 팀 공통 비용\nreq = {'search': 400, 'pay': 250, 'ml': 350}        # 팀별 CPU 요청(core) 월 평균\nbiz = {'search': 9_000_000, 'pay': 1_200_000, 'ml': 600_000}   # 단위: 검색 쿼리, 결제 건, 추론 건\n\ntotal_req = sum(req.values())\nalloc = {}\nfor t in req:\n    direct = cluster_cost * req[t] / total_req          # 요청량 비례(직접)\n    common = shared_cost / len(req)                      # 균등 배분(공통)\n    alloc[t] = direct + common\n    print(t, round(alloc[t]), f'단위비용 {alloc[t] / biz[t] * 1000:.2f}/1천건')\n# → search 14000 단위비용 1.56/1천건\n# → pay 9500 단위비용 7.92/1천건\n# → ml 12500 단위비용 20.83/1천건\nassert abs(sum(alloc.values()) - (cluster_cost + shared_cost)) < 1e-6\n# 요청(request) 대비 실제 사용률이 낮으면 유휴비용(idle)이 숨어 있다\nused = {'search': 300, 'pay': 100, 'ml': 280}\nidle = sum(cluster_cost * (req[t] - used[t]) / total_req for t in req)\nprint('유휴 비용', round(idle), f'({idle / cluster_cost:.0%})')   # → 유휴 비용 9600 (32%)\n~~~\n- 단위 경제성(비용/거래·사용자·추론)은 총액이 늘어도 효율이 좋아지는지를 보여 준다. 성장 중인 서비스에 총액 절감만 요구하면 성장을 막는다.\n\n## 5. 실행 예시 — 스팟과 GPU 배치 작업\n~~~python\n# 가상의 예: 10시간 배치(GPU) 작업 — 온디맨드 vs 스팟(중단 시 마지막 체크포인트로 복귀)\nimport random\nOD, SPOT, P_INT, WORK = 3.0, 0.9, 0.08, 10   # 시간당 단가, 시간당 중단 확률, 필요 작업 시간\n\ndef run_spot(ckpt, rng):\n    done = saved = hours = 0\n    while saved < WORK:\n        hours += 1\n        if rng.random() < P_INT:            # 이번 시간에 중단 → 진행분 손실\n            done = saved\n            continue\n        done += 1\n        if done % ckpt == 0 or done == WORK:\n            saved = done                    # 체크포인트 저장\n    return hours\n\nrng = random.Random(42)\nprint('온디맨드', OD * WORK, '시간', WORK)   # → 온디맨드 30.0 시간 10\nfor ckpt in (1, 5, 10):\n    hs = [run_spot(ckpt, rng) for _ in range(20000)]\n    avg = sum(hs) / len(hs)\n    print(f'스팟 체크포인트 {ckpt}h: 평균 비용 {SPOT * avg:.1f}, 평균 시간 {avg:.1f}')\n# → 스팟 체크포인트 1h: 평균 비용 9.8, 평균 시간 10.9\n# → 스팟 체크포인트 5h: 평균 비용 11.6, 평균 시간 12.9\n# → 스팟 체크포인트 10h: 평균 비용 14.6, 평균 시간 16.3\n# 해석해 검증: 체크포인트 n시간이면 블록당 기대 시간 = (1/q^n − 1)/(1 − q), q = 1 − P_INT\nq = 1 - P_INT\nfor ckpt in (1, 10):\n    exp = (WORK / ckpt) * (1 / q**ckpt - 1) / (1 - q)\n    print(ckpt, round(exp, 1))   # → 1 10.9 / 10 16.3\n~~~\n- 스팟은 단가가 아니라 **중단 내성 설계(체크포인트·재시도)** 를 사는 것이다. 마감이 있는 작업은 시간 지연도 비용이다.\n\n## 6. 실무 연결·최신 동향\n- AI·GPU 비용: 학습은 예약 용량·스팟+체크포인트, 추론은 토큰당 비용·GPU 활용률·캐시 적중률을 단위 지표로 본다. FOCUS 1.5의 AI 모델 과금 속성은 모델·토큰 유형별 비용 분석을 표준화하려는 흐름이다.\n- 플랫폼 팀: 네임스페이스·레이블 기반 배분 규칙, 예산 경보·이상 탐지, 정책 코드(필수 태그·인스턴스 유형 제한)를 골든 패스에 넣어 \"기본값이 싸게\" 만든다.\n- 실패 요인: 배분 규칙 합의 없이 차지백부터 시작(팀 간 분쟁), 절감액만 KPI(성장 억제), 태그 누락으로 미배분 비용 증가.\n\n> 기술사 포인트: \"FinOps = 비용 절감\"이 아니라 \"기술 지출의 비즈니스 가치 극대화\"로 정의하고, TBM(전체 IT 가치 투명성)·FinOps(가변 지출 실시간 최적화)를 비교표로 구분한 뒤 약정 최적화·단위 경제성 계산으로 실무성을 보여 준다.",
 "sum": "IT 비용 관리는 CAPEX·OPEX와 Run·Grow·Transform 두 축으로 분류하고, TBM 분류 체계(5.0.1)로 원장 비용을 서비스 단가로 바꾼다. FinOps는 6원칙·Inform-Optimize-Operate 반복으로 가변 기술 지출을 엔지니어·재무·제품이 함께 최적화하며, 2025 개정으로 Scope(Cloud+)를, FOCUS로 청구 데이터 표준을 갖췄다. 사용량 최적화 후 기저 부하에 약정하고, 총액보다 단위 경제성으로 평가한다.",
 "essay": {
  "q": "클라우드 비용 관리에 대하여 가. TBM과 FinOps의 개념과 비교 나. FinOps 생애주기와 요율·사용량 최적화 기법 다. AI·GPU 워크로드 비용 관리 방안을 설명하시오.",
  "intro": "클라우드로 IT 지출이 분산·변동 비용이 되면서 연 1회 예산 통제로는 낭비와 가치 판단이 불가능해졌다.",
  "body": [
   "TBM 4계층(비용 풀·자원 타워·솔루션·소비자)과 FinOps 6원칙·4도메인 비교표",
   "Inform→Optimize→Operate, 사용량 최적화(라이트사이징·유휴 제거) 후 요율 최적화(약정·스팟), 약정량 한계 분석",
   "배분·쇼백·차지백과 단위 경제성 지표, FOCUS 기반 데이터 통합",
   "AI·GPU: 예약 용량·스팟 체크포인트, 토큰당 비용·GPU 활용률, 정책 코드와 예산 경보"
  ],
  "concl": "비용 관리는 절감이 아니라 단위 경제성을 지표로 한 가치 관리이며, 플랫폼의 기본값과 정책에 내장해야 지속된다.",
  "kw": [
   "TBM",
   "FinOps",
   "Inform",
   "Optimize",
   "Operate",
   "약정",
   "단위 경제성",
   "FOCUS",
   "쇼백"
  ]
 },
 "rel": [
  "gv-it-investment",
  "gv-cloud-strategy",
  "sm-cloud-ops"
 ]
},
{
 "id": "gv-outsourcing",
 "s": "gv",
 "area": "소싱·서비스 수준",
 "title": "IT 아웃소싱과 소싱 전략",
 "kw": [
  "ITO·BPO·KPO",
  "선택적 아웃소싱",
  "거래 비용 이론",
  "핵심 역량",
  "멀티소싱",
  "SIAM",
  "성과 기반 계약",
  "출구 전략"
 ],
 "cues": [
  [
   "아웃소싱 유형을 대상과 범위 기준으로 나누면?",
   "대상: ITO(IT 운영·개발), BPO(업무 프로세스), KPO(분석·연구 등 지식 업무). 범위: 전면(Total) 아웃소싱, 선택적(Selective) 아웃소싱, 인소싱. 위치: 온쇼어·니어쇼어·오프쇼어. 실무에서는 선택적+멀티소싱이 주류다."
  ],
  [
   "거래 비용 이론으로 아웃소싱 여부를 판단하는 방법은?",
   "윌리엄슨의 거래 비용 이론은 시장 거래 비용(탐색·계약·감시·재협상)과 내부 조정 비용을 비교한다. 자산 특수성이 높고, 불확실성이 크고, 거래 빈도가 높을수록 기회주의(hold-up) 위험과 계약 비용이 커져 내부화가 유리하다. 표준화·범용 서비스는 시장 조달이 유리하다."
  ],
  [
   "핵심 역량 관점에서 아웃소싱하지 말아야 할 것은?",
   "경쟁 우위를 만드는 차별화 역량(고객 데이터 활용, 핵심 제품 플랫폼, 아키텍처 결정권)과 이를 통제하는 보유 역량(retained capability: 전략·아키텍처·계약·벤더 관리)은 남긴다. 범용 운영(헬프데스크, 인프라 운영)은 외부화 후보다."
  ],
  [
   "SIAM의 구조와 필요성은?",
   "SIAM(Service Integration and Management)은 여러 공급자를 하나의 종단 간 서비스로 통합 관리하는 모델로, 고객 조직(보유 역량)·서비스 통합자·서비스 공급자의 3계층이다. 멀티소싱에서 책임 공방, 공급자 간 인계 실패, 종단 간 SLA 부재를 해결한다. 통합자는 내부·외부·하이브리드·선도 공급자형으로 둘 수 있다."
  ],
  [
   "계약 구조(고정가·T&M·성과 기반)의 위험 배분 차이는?",
   "고정가는 범위·원가 위험을 공급자가 지므로 요구가 명확할 때 적합하나 변경 비용이 크다. T&M(투입 시간·자재)은 유연하지만 비용 위험이 고객에 있다. 성과 기반은 SLA·업무 결과에 대가를 연동해 이해를 맞추지만 측정 지표 설계가 어렵고 지표 왜곡 위험이 있다."
  ],
  [
   "아웃소싱 출구 전략에 포함할 항목은?",
   "① 계약 해지·이관 조항(이관 지원 기간·비용) ② 데이터·문서·코드·설정의 소유권과 반환 형식 ③ 지식 이전 계획과 핵심 인력 고용 승계 ④ 병행 운영 기간 ⑤ 대체 공급자·인소싱 시나리오와 정기 리허설. 계약 체결 시점에 이미 써 둬야 협상력이 있다."
  ]
 ],
 "notes": "## 1. 개념과 유형\n- 아웃소싱: 조직이 수행하던 IT 기능·프로세스를 외부 공급자에게 계약으로 맡기고 **결과(서비스 수준)를 관리**하는 소싱 방식. 맡겨도 책임(accountability)은 넘어가지 않는다.\n| 기준 | 유형 | 특징 |\n|---|---|---|\n| 대상 | ITO / BPO / KPO | IT 운영·개발 / 업무 프로세스 / 분석·연구 |\n| 범위 | 전면 / 선택적 / 인소싱 | 전면은 규모의 경제, 선택적은 위험 분산 |\n| 공급자 수 | 단일 / 멀티소싱 | 멀티는 경쟁·전문성, 통합 비용 증가 |\n| 위치 | 온쇼어 / 니어쇼어 / 오프쇼어 | 비용 vs 시차·언어·법역 |\n| 형태 | 전통 위탁 / 클라우드(IaaS~SaaS) / 매니지드 서비스 | 클라우드도 아웃소싱의 한 형태 |\n\n## 2. 소싱 의사결정 이론\n- **핵심 역량(Prahalad·Hamel)**: 차별화 역량은 보유, 범용 역량은 외부화.\n- **거래 비용 이론(Williamson)**: 자산 특수성·불확실성·빈도가 높을수록 계약·감시·재협상 비용과 hold-up 위험이 커져 내부화가 유리.\n- **자원 기반 관점**: 희소·모방 불가 자원은 내부 보유.\n- **대리인 이론**: 정보 비대칭 → 성과 지표·감사권·인센티브 설계로 대응.\n\n~~~text\n            전략적 중요도 높음\n                    │\n   전략적 파트너십   │   인소싱(보유)\n   (공동 투자·성과)  │   차별화 핵심\n ──────────────────┼────────────────── 자산 특수성·통제 필요\n   범용 아웃소싱     │   선택적 아웃소싱\n   (가격 경쟁)       │   + 강한 SLA·보유 역량\n                    │\n            전략적 중요도 낮음\n~~~\n\n## 3. 실행 예시 — 소싱 대안 가중 평가와 민감도\n~~~python\n# 가상의 예: 소싱 대안 가중 평가 + 가중치 민감도(비용 가중치를 바꾸면 순위가 언제 뒤집히나)\ncrit = ['비용', '역량·품질', '통제·유연성', '종속 위험(낮을수록 5)', '전략 적합']\nw = [0.30, 0.25, 0.20, 0.15, 0.10]\nalt = {                     # 1~5점\n    '인소싱':        [2, 3, 5, 5, 5],\n    '선택적+SIAM':   [4, 4, 3, 3, 4],\n    '전면 아웃소싱': [5, 4, 2, 1, 2],\n}\ndef score(s, w):\n    return sum(a * b for a, b in zip(s, w))\nfor k, s in alt.items():\n    print(k, round(score(s, w), 2))\n# → 인소싱 3.6 / 선택적+SIAM 3.65 / 전면 아웃소싱 3.25\n\ndef reweight(wc):           # 비용 가중치를 wc로 두고 나머지는 원래 비율 유지\n    rest = sum(w[1:])\n    return [wc] + [x * (1 - wc) / rest for x in w[1:]]\nprev = None\nfor i in range(5, 81, 5):\n    wc = i / 100\n    best = max(alt, key=lambda k: score(alt[k], reweight(wc)))\n    if best != prev:\n        print(f'비용 가중치 {wc:.2f}부터 1위: {best}')\n        prev = best\n# → 비용 가중치 0.05부터 1위: 인소싱\n# → 비용 가중치 0.30부터 1위: 선택적+SIAM\n# → 비용 가중치 0.55부터 1위: 전면 아웃소싱\n~~~\n- 1·2위 차이가 0.05점이면 결론이 아니라 **가중치 합의 문제**다. 민감도 구간을 의사결정 위원회에 함께 보고한다.\n\n## 4. 실행 예시 — 거래 비용을 넣은 5년 NPV\n~~~python\n# 가상의 예: 5년 인소싱 vs 아웃소싱 NPV — 거래 비용(전환·관리·출구)을 넣으면 결론이 바뀐다\nr, years = 0.07, 5\ninhouse = [1000] * years                 # 연간 운영비(인건비·도구 등, 백만 원)\nfee = [780] * years                      # 연간 아웃소싱 계약 금액\ntransition, exit_cost = 300, 250         # 1년차 전환 비용, 5년차 출구(재이관) 비용\n\ndef npv(flows):\n    return sum(c / (1 + r) ** (t + 1) for t, c in enumerate(flows))\n\ndef outsourced(gov_rate):\n    flows = [f * (1 + gov_rate) for f in fee]   # 벤더 관리·SLA 감시·계약 관리 = 거래 비용\n    flows[0] += transition\n    flows[-1] += exit_cost\n    return npv(flows)\n\nprint('인소싱', round(npv(inhouse)))     # → 인소싱 4100\nfor g in (0.0, 0.08, 0.15):\n    print(f'아웃소싱(관리비 {g:.0%})', round(outsourced(g)))\n# → 아웃소싱(관리비 0%) 3657 / 아웃소싱(관리비 8%) 3913 / 아웃소싱(관리비 15%) 4136\nlo, hi = 0.0, 1.0                        # 손익분기 관리비율(이분법)\nfor _ in range(60):\n    mid = (lo + hi) / 2\n    lo, hi = (mid, hi) if outsourced(mid) < npv(inhouse) else (lo, mid)\nprint(f'손익분기 관리비율 {lo:.1%}')      # → 손익분기 관리비율 13.9%\n~~~\n- 계약 금액만 비교한 22% 절감은 관리 비용 14% 근처에서 사라진다. 숨은 비용(전환·감시·출구)이 아웃소싱 실패의 대표 원인이다.\n\n## 5. 멀티소싱과 SIAM, 계약·벤더 관리\n| 구분 | 단일 아웃소싱 | 멀티소싱(통합 없음) | 멀티소싱 + SIAM |\n|---|---|---|---|\n| 종단 간 책임 | 공급자 1곳 | 불명확(책임 공방) | 서비스 통합자 |\n| 협상력·전문성 | 낮음 | 높음 | 높음 |\n| 통합 비용 | 낮음 | 숨은 비용 큼 | 명시적 비용 |\n| 핵심 장치 | SLA | 개별 SLA | 종단 간 SLA + OLA·협업 협약 |\n- SIAM 3계층: 고객 조직(보유 역량) — 서비스 통합자 — 서비스 공급자. 공급자 간 협업 협약(collaboration agreement)과 공통 프로세스(인시던트·변경)·도구가 핵심이다.\n- 계약 구조: 고정가(범위 명확), T&M(탐색적), 성과 기반(지표 성숙 시). 벤더 관리는 성과 리뷰·관계 관리·위험(재무 건전성, 종속, 재하도급) 관리를 포함한다.\n\n## 6. 실무 연결·최신 동향\n- 클라우드·SaaS는 \"표준화된 아웃소싱\"이다. 협상 여지는 적고, 종속과 데이터 반환이 핵심 위험이라 출구 전략이 더 중요해진다(상세는 클라우드 도입 전략).\n- 인소싱 회귀: 디지털 핵심 역량(제품·데이터·플랫폼 엔지니어링)을 내재화하고 범용 운영만 외부화하는 흐름. 다만 인력 확보·유지 비용을 과소평가하면 다시 실패한다.\n- AI 운영 대행·생성형 AI 기반 서비스 데스크 등 새 형태의 BPO가 늘면서, 성과 지표를 처리 건수에서 결과(해결률·경험 지표)로 옮기는 성과 기반 계약이 늘고 있다.\n- 공공 SW 사업 발주·대기업 참여 제한 등 제도는 소프트웨어공학 노트 참고.\n\n> 기술사 포인트: 유형 분류 → 이론(핵심 역량·거래 비용) → 의사결정 매트릭스와 가중 평가·NPV → 멀티소싱·SIAM → 출구 전략 순으로 쓰고, \"책임은 위탁되지 않는다\"와 숨은 거래 비용을 견해로 강조한다.",
 "sum": "아웃소싱은 IT 기능을 외부에 맡기고 서비스 수준을 관리하는 소싱 방식으로, 핵심 역량·거래 비용 이론에 따라 범용 기능은 외부화하고 차별화·통제 역량은 보유한다. 멀티소싱의 책임 공방은 SIAM(고객·통합자·공급자 3계층)과 종단 간 SLA로 해결하며, 계약 금액이 아닌 전환·관리·출구 비용을 포함한 NPV로 판단하고 출구 전략을 계약 시점에 마련한다.",
 "essay": {
  "q": "IT 소싱 전략에 대하여 가. 아웃소싱 유형과 의사결정 이론 나. 멀티소싱 환경에서 SIAM의 구조와 역할 다. 아웃소싱 계약 시 위험 관리와 출구 전략을 설명하시오.",
  "intro": "클라우드·매니지드 서비스 확산으로 거의 모든 조직이 멀티소싱 상태가 되었고, 공급자 통합과 종속 관리가 IT 관리의 핵심 과제가 되었다.",
  "body": [
   "유형(ITO·BPO·KPO, 전면·선택적, 위치)과 이론(핵심 역량·거래 비용·대리인), 의사결정 매트릭스",
   "가중 평가·민감도와 거래 비용 포함 NPV 비교",
   "SIAM 3계층·통합자 유형·협업 협약·종단 간 SLA",
   "계약 구조별 위험 배분, 벤더 관리, 출구 전략(데이터 반환·지식 이전·병행 운영)"
  ],
  "concl": "아웃소싱은 책임이 아니라 실행을 맡기는 것이며, 보유 역량과 출구 전략이 없는 아웃소싱은 종속으로 끝난다.",
  "kw": [
   "ITO",
   "선택적 아웃소싱",
   "거래 비용",
   "핵심 역량",
   "멀티소싱",
   "SIAM",
   "성과 기반",
   "출구 전략",
   "보유 역량"
  ]
 },
 "rel": [
  "gv-sla",
  "gv-cloud-strategy",
  "gv-it-risk"
 ]
},
{
 "id": "gv-sla",
 "s": "gv",
 "area": "소싱·서비스 수준",
 "title": "SLA·SLM 설계와 서비스 수준 측정",
 "kw": [
  "SLM",
  "SLA·OLA·UC",
  "가용률",
  "서비스 크레딧",
  "XLA",
  "SLO",
  "수박 효과",
  "공공 SLA"
 ],
 "cues": [
  [
   "SLA·OLA·UC의 관계를 설명하시오.",
   "SLA는 서비스 제공자와 고객 간 서비스 수준 합의, OLA는 제공 조직 내부 팀 간 운영 수준 합의, UC(Underpinning Contract)는 외부 공급자와의 계약이다. 종단 간 SLA를 지키려면 OLA·UC 목표가 SLA보다 엄격하게, 직렬 구성이면 곱이 SLA 이상이 되도록 설계해야 한다."
  ],
  [
   "SLM(서비스 수준 관리) 프로세스의 주요 활동은?",
   "① 서비스 요구 파악(고객 업무 결과) ② 서비스 카탈로그 기반 SLA 협상·합의 ③ OLA·UC 정렬 ④ 측정·모니터링 ⑤ 정기 보고·서비스 리뷰 ⑥ 미달 원인 분석과 서비스 개선 계획(SIP) ⑦ SLA 재검토. ITIL 4에서는 서비스 수준 관리 관행으로 다룬다."
  ],
  [
   "가용률 계산에서 계획 정지를 어떻게 다루며 함정은?",
   "가용률 = (약정 서비스 시간 − 장애 시간) ÷ 약정 서비스 시간. 사전 공지된 정기 점검은 약정 시간에서 빼는 것이 일반적이라, SLA 가용률은 사용자 체감보다 높게 나온다. 공지 없는 점검 연장은 장애로 세고, 측정 지점(사용자 관점 합성 모니터링 vs 서버 내부)과 부분 장애 처리 기준을 계약에 명시해야 한다."
  ],
  [
   "위약금·서비스 크레딧 산식 설계 시 고려사항은?",
   "구간별 크레딧(예: 목표 미달 정도에 따라 월 요금의 일정 %), 상한(cap), 면책(불가항력·고객 귀책·계획 정지), 청구 절차·기한, 인센티브(초과 달성 보상) 여부를 정한다. 크레딧이 실제 손실보다 훨씬 작으면 억지력이 없으므로 업무 영향도와 연계하고, 반복 미달 시 해지권을 둔다."
  ],
  [
   "SLA와 SLO의 차이는?",
   "SLA는 미달 시 금전·법적 결과가 있는 외부 계약이고, SLO는 내부 신뢰성 목표(SLI의 목표값)로 에러 버짓을 통해 출시 속도와 안정성을 조절하는 도구다. 보통 SLO를 SLA보다 엄격하게 두어 계약 위반 전에 경보와 조치가 일어나게 한다."
  ],
  [
   "XLA(경험 수준 협약)가 등장한 배경과 지표는?",
   "SLA 지표는 모두 녹색인데 사용자는 불만인 수박 효과(watermelon effect)를 해결하려고 등장했다. 처리 시간 대신 사용자 만족(CSAT), 고객 노력 점수(CES), 디지털 경험 점수, 업무 생산성 손실 시간 같은 결과·경험 지표를 합의한다. 단독보다 SLA와 함께 운용한다."
  ]
 ],
 "notes": "## 1. 개념\n- **SLM(Service Level Management)**: 업무 결과에 맞는 서비스 수준 목표를 정하고, 합의·측정·보고·개선하는 관리 활동. 산출물이 SLA다.\n- **SLA·OLA·UC**: 고객과의 합의 / 내부 팀 간 운영 합의 / 외부 공급자 계약. 종단 간 약속(SLA)을 내부(OLA)·외부(UC) 약속이 받쳐야 한다.\n~~~text\n 고객 ──SLA──> [IT 서비스 제공자]\n                 ├─OLA──> 네트워크팀\n                 ├─OLA──> 애플리케이션 운영팀\n                 └─UC───> 클라우드 DB 공급자, CDN 공급자\n~~~\n| 구분 | SLA | OLA | UC | SLO | XLA |\n|---|---|---|---|---|---|\n| 당사자 | 제공자↔고객 | 내부 팀 간 | 제공자↔외부 공급자 | 내부 목표 | 제공자↔고객 |\n| 구속력 | 계약·크레딧 | 내부 합의 | 계약 | 없음(에러 버짓) | 합의(보상 연동 가능) |\n| 지표 | 가용률·응답·해결 | 처리 시간 | 공급자 지표 | SLI 목표값 | 만족·노력·경험 |\n\n## 2. SLM 프로세스와 지표 설계\n- 절차: 요구 파악 → 카탈로그 기반 협상 → OLA·UC 정렬 → 측정 → 보고·서비스 리뷰 → 서비스 개선 계획(SIP) → 재검토.\n- 지표 유형: 가용률, 응답 시간(백분위), 인시던트 응답·해결 시간(우선순위별), 요청 이행 시간, 변경 성공률, 만족도.\n- 측정 원칙: 사용자 관점 측정 지점(합성 모니터링), 평균 대신 백분위·준수율, 서비스 시간(24×7 vs 업무 시간) 명시, 데이터 출처와 산식 합의.\n\n## 3. 실행 예시 — 가용률과 서비스 크레딧\n~~~python\n# 가상의 예: 30일 월간 가용률(계획 정지 제외)과 서비스 크레딧 산정\nMONTH = 30 * 24 * 60                      # 43,200분\nplanned = 240                             # 사전 공지된 정기 점검(분) → 약정 시간에서 제외\nunplanned = [25, 18, 9, 30]               # 장애(분). 30분은 공지 없이 연장된 점검 → 장애로 계산\n\nagreed = MONTH - planned                  # 약정 서비스 시간\ndown = sum(unplanned)\navail = (agreed - down) / agreed\nuser_view = (MONTH - planned - down) / MONTH      # 사용자 체감(계획 정지 포함)\nprint(f'SLA 가용률 {avail:.4%}  사용자 체감 {user_view:.4%}')\n# → SLA 가용률 99.8091%  사용자 체감 99.2546%\n\ntiers = [(0.999, 0), (0.99, 10), (0.95, 25), (0.0, 100)]   # (하한, 월 요금 대비 크레딧 %)\ndef credit(a):\n    return next(c for lo, c in tiers if a >= lo)\nfee = 20_000_000\nprint('크레딧', credit(avail), '% →', fee * credit(avail) // 100, '원')   # → 크레딧 10 % → 2000000 원\n\nbudget = agreed * (1 - 0.999)             # 목표 99.9%의 월 허용 장애 시간(분)\nprint('허용 장애', round(budget, 1), '분, 초과', round(down - budget, 1), '분')\n# → 허용 장애 43.0 분, 초과 39.0 분\n~~~\n\n## 4. 실행 예시 — 종단 간 SLA에서 OLA 목표 역산\n~~~python\n# 가상의 예: 종단 간 SLA 99.9%를 지키려면 내부 OLA는 얼마여야 하나(직렬 구성)\nfrom math import prod, sqrt\nSLA = 0.999\nuc = {'클라우드 DB(UC)': 0.9995, 'CDN(UC)': 0.9999}      # 외부 공급자 약정\nneed_internal = SLA / prod(uc.values())                    # 내부 구성요소 곱이 넘어야 할 값\neach = sqrt(need_internal)                                 # 네트워크·앱 운영팀 두 OLA에 균등 배분\nprint(f'내부 합계 ≥ {need_internal:.5f}, OLA 각각 ≥ {each:.5f}')\n# → 내부 합계 ≥ 0.99960, OLA 각각 ≥ 0.99980\n\ndb2 = 1 - (1 - uc['클라우드 DB(UC)']) ** 2                 # DB 이중화(병렬, 독립 가정)\nneed2 = SLA / (db2 * uc['CDN(UC)'])\nprint(f'DB 이중화 {db2:.7f} → OLA 각각 ≥ {sqrt(need2):.5f}')\n# → DB 이중화 0.9999997 → OLA 각각 ≥ 0.99955\nassert prod([each, each, *uc.values()]) >= SLA - 1e-12\n~~~\n- 공급자 UC 99.95%를 그대로 고객 SLA 99.9%에 쓰면 내부 팀에 남는 여유는 0.04%p뿐이다. 이중화로 구조를 바꾸거나 SLA를 낮춰야 한다.\n\n## 5. 실행 예시 — 준수율·백분위와 수박 효과\n~~~python\n# 가상의 예: 해결 시간 SLA 준수율 vs 평균·백분위, 그리고 수박 효과(SLA 녹색, 체감 적색)\nimport statistics as st\ntarget = {'P1': 4, 'P2': 8}                       # 해결 목표(시간)\ntickets = [('P1', h) for h in (1, 2, 2, 3, 3, 3.5, 3.8, 3.9, 11, 15)] + \\\n          [('P2', h) for h in (2, 3, 4, 5, 6, 6, 7, 7.5, 7.9, 30)]\nfor p in target:\n    hs = sorted(h for q, h in tickets if q == p)\n    ok = sum(h <= target[p] for h in hs) / len(hs)\n    p90 = st.quantiles(hs, n=10, method='inclusive')[-1]\n    print(p, f'준수율 {ok:.0%}', f'평균 {st.mean(hs):.1f}h', f'P90 {p90:.1f}h')\n# → P1 준수율 80% 평균 4.8h P90 11.4h\n# → P2 준수율 90% 평균 7.8h P90 10.1h\n\ncsat, ces = 3.1, 5.2      # XLA 예: CSAT(5점), 고객 노력 점수 CES(7점, 낮을수록 좋음)\nxla = 0.6 * (csat - 1) / 4 * 100 + 0.4 * (7 - ces) / 6 * 100\nprint(f'XLA 지수 {xla:.1f} (목표 70)')   # → XLA 지수 43.5 (목표 70)\n~~~\n- P2는 \"준수율 90%\" 목표라면 녹색이지만 30시간짜리 1건과 낮은 CSAT가 불만의 실체다. 준수율 + 꼬리(P90·최대) + 경험 지표를 함께 본다.\n\n## 6. 공공 SLA와 실무 연결\n- 공공 정보화 사업은 정보시스템 등급(중요도)에 따라 서비스 수준 목표와 평가·보상 기준을 정한다(정보관리 139회 2교시 출제, 산식·등급 기준 상세는 소프트웨어공학 노트).\n- SRE 연결: SLA(외부 계약) ⊃ 더 엄격한 SLO(내부) ← SLI(측정). SLO 위반 경보가 SLA 위반보다 먼저 울리게 설계한다(상세는 SRE 노트).\n- 클라우드 공급자 SLA는 대부분 크레딧이 유일한 구제 수단이고 상한이 있어, 업무 손실은 아키텍처(다중 영역·DR)로 막아야 한다.\n\n> 기술사 포인트: SLA·OLA·UC·SLO·XLA 비교표, 계획 정지 제외 가용률 계산, OLA 역산(직렬 곱), 수박 효과 대응을 묶어 \"계약이 아니라 측정 가능한 업무 결과를 합의하는 관리 체계\"로 결론 낸다.",
 "sum": "SLM은 업무 결과에 맞는 서비스 수준을 합의·측정·보고·개선하는 활동으로, 고객 SLA를 내부 OLA와 외부 UC가 받쳐야 하며 직렬 구성이면 곱이 SLA 이상이 되도록 역산한다. 가용률은 계획 정지를 제외해 계산하므로 사용자 체감과 차이가 나며, 크레딧 산식·면책·측정 지점을 명시해야 한다. 평균 대신 준수율·백분위를 쓰고, 수박 효과는 XLA로, 내부 운영은 더 엄격한 SLO로 보완한다.",
 "essay": {
  "q": "서비스 수준 관리에 대하여 가. SLA·OLA·UC의 관계와 SLM 절차 나. 서비스 수준 지표 설계와 가용률·서비스 크레딧 산정 방법 다. SLA의 한계와 XLA·SLO를 통한 보완 방안을 설명하시오.",
  "intro": "멀티소싱·클라우드 환경에서는 여러 공급자의 약속을 엮어 종단 간 서비스 수준을 보장해야 하므로 측정 가능한 합의 체계가 필수다.",
  "body": [
   "SLA·OLA·UC 구조와 비교표, SLM 절차(요구·협상·측정·리뷰·SIP)",
   "지표 유형과 측정 원칙(사용자 관점·백분위·서비스 시간), 계획 정지 제외 가용률, 크레딧 구간·상한·면책",
   "종단 간 SLA에서 OLA·UC 목표 역산과 이중화 효과",
   "수박 효과와 XLA, SLO·에러 버짓, 공공 SLA·등급제 연결"
  ],
  "concl": "SLA는 최소한의 계약 장치일 뿐이며, 업무 결과·사용자 경험과 내부 SLO를 함께 관리해야 실제 서비스 품질이 보장된다.",
  "kw": [
   "SLM",
   "SLA",
   "OLA",
   "UC",
   "가용률",
   "서비스 크레딧",
   "XLA",
   "SLO",
   "수박 효과"
  ]
 },
 "rel": [
  "sm-sre",
  "sm-availability",
  "gv-outsourcing"
 ]
},
{
 "id": "gv-cloud-strategy",
 "s": "gv",
 "area": "소싱·서비스 수준",
 "title": "클라우드 도입 전략과 마이그레이션",
 "kw": [
  "CAF",
  "7R",
  "랜딩 존",
  "하이브리드·멀티클라우드",
  "소버린 클라우드",
  "마이그레이션 웨이브",
  "리패트리에이션",
  "출구 전략"
 ],
 "cues": [
  [
   "클라우드 도입 프레임워크(CAF)의 구성을 AWS·Azure 예로 설명하시오.",
   "AWS CAF는 6관점(Business·People·Governance·Platform·Security·Operations)과 Envision→Align→Launch→Scale 여정으로 구성된다. Azure CAF는 Strategy·Planning·Ready(Architecture)·Governance·Security·Management 영역으로 구성된다. 공통적으로 기술 이전보다 조직·거버넌스·운영 역량 준비를 강조한다."
  ],
  [
   "마이그레이션 7R을 쓰시오.",
   "① Retire(폐기) ② Retain(유지·보류) ③ Rehost(lift and shift) ④ Relocate(하이퍼바이저 단위 이전, 예: VMware 기반 그대로) ⑤ Repurchase(SaaS 등으로 교체) ⑥ Replatform(관리형 DB 등 부분 최적화) ⑦ Refactor·Re-architect(클라우드 네이티브 재설계). 뒤로 갈수록 비용·위험·효과가 크다."
  ],
  [
   "7R 선택 기준은?",
   "업무 가치·차별화 정도, 사용률, SaaS 대체 가능성, 클라우드 적합도(기술 부채·의존성), 규제·지연·설비 연동 제약, 일정·인력. 안 쓰는 것은 Retire, 제약이 있으면 Retain, 범용 기능은 Repurchase, 차별화 핵심이면서 준비된 것은 Refactor, 나머지는 Rehost·Replatform이 1차 후보다."
  ],
  [
   "랜딩 존(Landing Zone)이란?",
   "워크로드를 받기 전에 미리 구성하는 다계정·다구독 기반 환경으로, 계정 구조·ID 연동·네트워크 토폴로지·보안 기준선·로깅·정책(가드레일)·비용 태그를 코드로 표준화한 것이다. 마이그레이션 속도와 거버넌스를 동시에 확보하는 플랫폼 팀의 첫 산출물이다."
  ],
  [
   "마이그레이션 웨이브 계획 방법은?",
   "자산 탐색으로 서버·애플리케이션 의존성을 수집하고, 통신이 잦은 구성요소는 같은 이동 묶음(move group)으로 묶는다. 묶음 간 의존성을 위상 순서로 정렬해 공급자 쪽부터 옮기고, 웨이브당 용량·위험·업무 일정(동결 기간)을 고려해 배치한다. 초기 웨이브는 위험 낮은 앱으로 학습한다."
  ],
  [
   "클라우드 출구 전략과 리패트리에이션 판단 요소는?",
   "출구 전략: 데이터 반환 형식·이전 비용(egress), 이식 가능한 아키텍처(컨테이너·오픈 표준), 계약 해지 조항, 대체 경로 리허설. 리패트리에이션은 안정적·대규모·예측 가능 부하에서 클라우드 월 비용 절감액이 장비 투자와 이전 일회성 비용을 내용연수 안에 회수하는지(손익분기)와 운영 역량·탄력성 상실을 함께 따진다."
  ]
 ],
 "notes": "## 1. 개념 — 클라우드 도입은 조직 변화다\n- 클라우드 도입 전략: 사업 목표(민첩성·확장·비용 구조·혁신)를 정의하고, 조직·거버넌스·플랫폼·운영 역량을 갖춘 뒤 워크로드별 이전 방식을 정해 단계적으로 옮기는 계획.\n- **CAF(Cloud Adoption Framework)**: 공급자가 제시하는 도입 지침 묶음.\n| 구분 | AWS CAF | Azure CAF |\n|---|---|---|\n| 구조 | 6관점: Business, People, Governance, Platform, Security, Operations | Strategy, Planning, Ready(Architecture), Governance, Security, Management |\n| 여정 | Envision → Align → Launch → Scale | 전략·계획이 나머지 영역을 이끔 |\n| 공통 메시지 | 기술보다 사람·거버넌스·운영 역량 | 랜딩 존·거버넌스 선행 |\n\n## 2. 마이그레이션 7R(AWS 분류)\n| R | 내용 | 비용·위험 | 효과 |\n|---|---|---|---|\n| Retire | 폐기 | 최소 | 즉시 절감 |\n| Retain | 유지·보류(규제·지연·설비 연동) | 없음 | 없음 |\n| Rehost | 변경 없이 이전(lift and shift) | 낮음 | 속도, 최적화 미흡 |\n| Relocate | 하이퍼바이저 단위 이전(VMware 기반 등) | 낮음 | 데이터센터 퇴거 가속 |\n| Repurchase | SaaS 등 다른 제품으로 교체 | 중간(데이터 이관·업무 변화) | 운영 부담 제거 |\n| Replatform | 관리형 서비스로 부분 최적화 | 중간 | 운영 효율 |\n| Refactor | 클라우드 네이티브 재설계 | 높음 | 민첩성·탄력성 극대화 |\n\n## 3. 실행 예시 — 포트폴리오 7R 1차 배정\n~~~python\n# 가상의 예: 애플리케이션 포트폴리오에 7R 후보를 규칙으로 1차 배정(최종 결정은 워크숍에서)\napps = [  # 이름, 업무가치(1~5), 사용률, SaaS 대체, 클라우드 적합도(1~5), 규제·지연 제약, VMware 기반\n    ('legacy-report', 1, 0.02, False, 2, False, False),\n    ('hr-portal',     3, 0.60, True,  3, False, False),\n    ('mes-line',      5, 0.90, False, 1, True,  False),\n    ('order-api',     5, 0.95, False, 5, False, False),\n    ('erp-db',        4, 0.80, False, 3, False, False),\n    ('vm-farm-a',     3, 0.70, False, 3, False, True),\n    ('intranet',      2, 0.40, False, 3, False, False),\n]\ndef decide(v, use, saas, fit, constrained, vmw):\n    if use < 0.05 or v == 1:   return 'Retire'      # 안 쓰는 것부터 없앤다\n    if constrained:            return 'Retain'      # 규제·초저지연·설비 연동\n    if saas:                   return 'Repurchase'\n    if vmw:                    return 'Relocate'    # 하이퍼바이저 단위 이전\n    if v >= 5 and fit >= 4:    return 'Refactor'    # 차별화 핵심 + 준비됨 → 클라우드 네이티브\n    if fit >= 3 and v >= 4:    return 'Replatform'  # 관리형 DB 등 부분 최적화\n    return 'Rehost'\nfrom collections import Counter\nplan = {a[0]: decide(*a[1:]) for a in apps}\nfor k, r in plan.items():\n    print(f'{k:14s}{r}')\n# → legacy-report Retire / hr-portal Repurchase / mes-line Retain / order-api Refactor\n# → erp-db Replatform / vm-farm-a Relocate / intranet Rehost\nprint(dict(Counter(plan.values())))   # → 7개 R에 1개씩\n~~~\n\n## 4. 실행 예시 — 의존성 그래프로 웨이브 묶기\n~~~python\n# 가상의 예: tight = 호출이 잦아 같은 웨이브로 함께, loose = API 호출(공급자를 먼저 옮김)\nservers = {'web': 4, 'api': 3, 'cache': 1, 'db': 2, 'auth': 2, 'batch': 3, 'report': 2, 'dw': 4}\nedges = [('web', 'api', 'tight'), ('api', 'cache', 'tight'), ('api', 'db', 'loose'),\n         ('api', 'auth', 'loose'), ('batch', 'db', 'tight'), ('report', 'dw', 'tight'),\n         ('dw', 'db', 'loose')]\nCAP = 10                                   # 웨이브당 최대 서버 수\n\nparent = {n: n for n in servers}           # 유니온-파인드로 tight 묶음 만들기\ndef find(x):\n    while parent[x] != x:\n        parent[x] = parent[parent[x]]\n        x = parent[x]\n    return x\nfor a, b, k in edges:\n    if k == 'tight':\n        parent[find(a)] = find(b)\ngroups = {}\nfor n in servers:\n    groups.setdefault(find(n), []).append(n)\ngid = {n: find(n) for n in servers}\ndeps = {g: set() for g in groups}          # 소비자 묶음 → 공급자 묶음\nfor a, b, k in edges:\n    if k == 'loose' and gid[a] != gid[b]:\n        deps[gid[a]].add(gid[b])\n\nwaves, done = [], set()\nwhile len(done) < len(groups):\n    ready = sorted((g for g in groups if g not in done and deps[g] <= done),\n                   key=lambda g: sum(servers[n] for n in groups[g]))\n    assert ready, '순환 의존성 — 묶음을 다시 설계'\n    wave, size = [], 0\n    for g in ready:\n        s = sum(servers[n] for n in groups[g])\n        if size + s <= CAP or not wave:\n            wave.append(g); size += s\n    done |= set(wave)\n    waves.append((sorted(n for g in wave for n in groups[g]), size))\nfor i, (w, s) in enumerate(waves, 1):\n    print(f'웨이브 {i}: {w} 서버 {s}')\n# → 웨이브 1: ['auth', 'batch', 'db'] 서버 7\n# → 웨이브 2: ['dw', 'report'] 서버 6\n# → 웨이브 3: ['api', 'cache', 'web'] 서버 8\n~~~\n\n## 5. 실행 예시 — 리패트리에이션 손익분기\n~~~python\n# 가상의 예: 안정 부하 워크로드의 리패트리에이션(클라우드→온프레미스) 손익분기\ncloud_month = 120.0           # 현재 클라우드 월 비용(약정 할인 반영, 백만 원)\ncapex = 2400.0                # 서버·스토리지·네트워크 구매\nonprem_month = 45.0           # 상면·전력·유지보수·운영 인력 증분\nexit_once = 180.0             # 데이터 이전(egress)·재구축·병행 운영 일회성 비용\nlife = 60                     # 장비 내용연수(월)\n\nsaving = cloud_month - onprem_month\nbreakeven = (capex + exit_once) / saving\nprint(f'손익분기 {breakeven:.1f}개월')                      # → 손익분기 34.4개월\nfive_year = saving * life - capex - exit_once\nprint('5년 순절감', round(five_year))                       # → 5년 순절감 1920\nsaving2 = cloud_month * 0.7 - onprem_month                  # 부하가 줄어 클라우드 비용 30% 감소 시\nprint(f'부하 감소 시 손익분기 {(capex + exit_once) / saving2:.1f}개월')   # → 66.2개월(내용연수 초과)\n~~~\n\n## 6. 하이브리드·멀티클라우드, 주권, 출구 전략\n- 하이브리드(온프레미스+클라우드)는 규제·지연·기존 투자, 멀티클라우드는 서비스 선택·협상력·집중 위험 분산이 동기다. 대가는 운영 복잡도·인력·데이터 이동 비용이므로 \"워크로드별 단일 클라우드 + 이식 가능한 플랫폼(쿠버네티스·IaC)\"이 현실적 절충이다.\n- 데이터 주권·소버린 클라우드: 데이터 위치·운영 인력·법적 관할(외국 법의 접근 가능성)을 통제하는 요구. 공공·금융은 보안 인증과 국내 리전·운영 요건을 확인해야 한다.\n- 출구 전략: EU Data Act는 2025.9.12부터 적용되며 클라우드 전환(switching) 권리를 규정하고, 2027.1.12부터 전환·egress 비용 부과를 금지한다(EU 집행위원회 디지털 옴니버스 개정 제안의 영향은 확인 필요). 국내 조직도 계약에 데이터 반환 형식·지원 기간을 명시하는 근거로 참고할 만하다.\n- 플랫폼 팀 관점: 랜딩 존(계정 구조·ID·네트워크·가드레일·로깅·태그)을 코드로 먼저 만들고, 골든 패스로 마이그레이션 팩토리(반복 가능한 이전 절차)를 운영한다.\n\n> 기술사 포인트: CAF(관점·여정) → 7R 비교표와 선택 기준 → 랜딩 존 → 의존성 기반 웨이브 계획 → 하이브리드·주권·출구 전략 순으로 쓰고, \"클라우드 도입은 이전이 아니라 운영 모델 전환\"이라는 견해와 리패트리에이션 손익분기 계산으로 균형을 보인다.",
 "sum": "클라우드 도입은 CAF가 말하듯 조직·거버넌스·플랫폼·운영 역량을 갖추는 운영 모델 전환이다. 워크로드별로 7R(Retire·Retain·Rehost·Relocate·Repurchase·Replatform·Refactor)을 업무 가치·적합도·제약 기준으로 정하고, 랜딩 존을 먼저 만든 뒤 의존성 그래프로 묶은 웨이브 단위로 이전한다. 하이브리드·멀티클라우드와 주권 요구, 출구 전략(데이터 반환·egress·이식성)과 리패트리에이션 손익분기를 함께 관리한다.",
 "essay": {
  "q": "클라우드 전환에 대하여 가. 클라우드 도입 프레임워크와 마이그레이션 7R 나. 마이그레이션 웨이브 계획과 랜딩 존 다. 멀티클라우드·데이터 주권 환경의 출구 전략을 설명하시오.",
  "intro": "공공·민간 모두 클라우드 전환이 확산되었지만, 단순 이전(lift and shift) 후 비용 증가와 종속 문제가 드러나면서 전략적 접근이 요구된다.",
  "body": [
   "CAF 관점·여정(AWS 6관점, Envision~Scale / Azure 영역) 비교",
   "7R 비교표와 선택 기준, 포트폴리오 1차 배정",
   "랜딩 존 구성 요소와 의존성 그래프 기반 웨이브 계획(이동 묶음·위상 순서·용량)",
   "하이브리드·멀티클라우드 득실, 소버린 클라우드, 출구 전략과 리패트리에이션 손익분기"
  ],
  "concl": "클라우드 전환의 성패는 이전 속도가 아니라 운영 모델·거버넌스 전환과 출구 가능성 확보에 달려 있다.",
  "kw": [
   "CAF",
   "7R",
   "Rehost",
   "Refactor",
   "랜딩 존",
   "웨이브",
   "멀티클라우드",
   "데이터 주권",
   "출구 전략"
  ]
 },
 "rel": [
  "gv-it-cost",
  "sm-dr",
  "gv-outsourcing"
 ]
}
);
