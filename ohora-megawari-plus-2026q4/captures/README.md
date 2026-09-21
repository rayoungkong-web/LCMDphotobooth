# 게시물 원문 캡처 넣는 곳

이 폴더에 아래 파일명 그대로 스크린샷을 넣으면 `index.html` 의 해당 카드가
**자동으로 원문 캡처로 교체**됩니다. 파일이 없으면 수집 데이터로 재구성한 카드가 그대로 보입니다.
코드 수정 불필요 — 파일만 넣고 PDF를 다시 뽑으면 됩니다.

이 세션에서는 `x.com` 과 `pbs.twimg.com` 이 이그레스 정책에서 차단(403)되어
원문 캡처를 직접 가져올 수 없었습니다. 로그인된 브라우저에서 아래 링크를 열어 캡처해 주세요.

## 캡처 대상 10건

| 파일명 | 사용 페이지 | 계정 | 게시일 | IMP | 게시물 링크 |
|---|---|---|---|---|---|
| `yuMi426__.png` | p5, p7 | @yuMi426__ | 2026.09.03 | 7,200,000 | https://x.com/yuMi426__/status/2095442615802249328 |
| `shmira0601.png` | p5, p7 | @shmira0601 | 2026.09.17 | 1,300,000 | https://x.com/shmira0601/status/2100496679090995221 |
| `sararachanyo.png` | p7 | @sararachanyo | 2026.04.30 | 1,300,000 | https://x.com/sararachanyo/status/2049769397284401257 |
| `ohora_jp.png` | p7 | @ohora_jp | 2026.06.03 | 1,100,000 | https://x.com/ohora_jp/status/2062082327124091357 |
| `mochi__cosme.png` | p8 | @mochi__cosme | 2026.03.05 | 477,000 | https://x.com/mochi__cosme/status/2029482387571449957 |
| `japancapsuletoy.png` | p8 | @japancapsuletoy | 2026.08.25 | 344,000 | https://x.com/japancapsuletoy/status/2092092374021443980 |
| `momoha_csm.png` | p8 | @momoha_csm | 2026.04.28 | 3,700 | https://x.com/momoha_csm/status/2049095640018481583 |
| `skm6c.png` | p8 | @skm6c | 2026.09.19 | 89 | https://x.com/skm6c/status/2101186066598580270 |
| `keitadj3.png` | p5 | @keitadj3 (DASHING DIVA) | 2026.09.17 | 107,000 | https://x.com/keitadj3/status/2100557955553001918 |
| `rii191002.png` | p5 | @rii191002 (DASHING DIVA) | 2026.08.15 | 1,500 | https://x.com/rii191002/status/2088505114428686626 |

## 캡처 요령

- **세로 비율로** 캡처하세요. 카드 슬롯이 세로로 길고(약 215×230px 비율), `object-fit: cover` +
  `object-position: top` 이라 **위쪽이 우선** 표시됩니다. 계정명·본문 첫 줄·이미지가 위에 오게 잡으면 됩니다.
- 게시물 한 건이 화면에 꽉 차도록, 주변 UI(사이드바·추천 등)는 빼고 잘라 주세요.
- 파일 형식은 `.png` (파일명 고정). `.jpg` 를 쓰려면 `index.html` 의 `captures/<name>.png` 를 같이 바꿔야 합니다.
- 넣고 나면 각 장 기준선의 "카드 재구성" 문구가 자동으로 "원문 캡처" 로 바뀝니다.

## PDF 다시 뽑기

```bash
node render.js   # 960x540px, printBackground, 20p
```
