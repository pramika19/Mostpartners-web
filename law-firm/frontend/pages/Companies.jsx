import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ChoicePill from '../components/shared/ChoicePill.jsx'
import useStoredChoice from '../hooks/useStoredChoice.js'
import OutcomeSelector from '../components/shared/OutcomeSelector.jsx'
import OutcomeMatrix from '../components/shared/OutcomeMatrix.jsx'
import WorkSplit from '../components/shared/WorkSplit.jsx'
import LayoutPills, { ACHIEVE_IDS, WORK_IDS } from '../components/shared/LayoutPills.jsx'
import useInView from '../hooks/useInView.js'
import startAudienceMotion from '../hooks/audienceMotion.js'
import GrowthJourney, { growthLine } from '../components/shared/GrowthJourney.jsx'

// Audience page; audienceMotion.js runs the motion

const IMG = `${import.meta.env.BASE_URL}images/`
const NB = '\u00a0' // non-breaking space

// Pictures (CSS vars on main); Rich always uses the tan waves
const ART = {
  '--pg-art-tan': `url("${IMG}companies-waves-latte.webp")`,
  '--pg-art-grey': `url("${IMG}companies-waves-overlay.webp")`,
  '--pg-far-art': `url("${IMG}grow-sky-founders.jpg")`,
  '--pg-ridge-art': `url("${IMG}footer.svg")`,
  '--pg-hww-art': `url("${IMG}hww-companies-areas.webp")`,
}

// Hero looks (Original only)
const LOOKS = [
  { id: 'tan-waves', label: 'Tan waves', swatch: '#c7a68a' },
  { id: 'waves', label: 'Grey waves', swatch: '#8d8d90' },
]
// Hero glowing line: page colour or the Founders orange
const LINES = [
  { id: 'page', label: 'Soft', swatch: '#e5ceb7' },
  { id: 'orange', label: 'Orange', swatch: '#ffa86e' },
]
const ACHIEVE_INTRO = 'Strong legal foundations that keep your organisation moving forward.'
// What We Help You Achieve: label = Selector title, text = original copy
const ACHIEVE = [
  { label: 'Structure for scale', text: 'Group structures and governance designed for the company you are becoming.' },
  { label: 'Contracts that work', text: 'Commercial terms that protect you without slowing down sales.' },
  { label: 'Compliant operations', text: 'GDPR, employment and regulatory compliance handled with care.' },
  { label: 'Protected IP', text: 'Your brand, software and know-how secured in every market.' },
  { label: 'Motivated teams', text: 'Incentive and equity programmes that attract and retain talent.' },
  { label: 'New markets', text: 'Cross-border expansion across Europe, the US and the UK.' },
]

// How We Work with Companies, in page order
const WORK_STEPS = [
  { name: 'Clear, scalable legal frameworks', copy: 'That support operations, investment readiness, and organisational growth.' },
  { name: 'Commercial and product-minded guidance', copy: 'Aligned with your business model.' },
  { name: 'Cross-border capability', copy: 'Across Poland, the UK, the US, and other key markets.' },
  { name: 'Collaboration with internal teams', copy: 'Leadership, finance, HR, and in-house legal.' },
  { name: 'Consistent, ongoing support', copy: 'As your organisation grows.' },
]

// Our Expertise, in page order
const EXPERTISE_STEPS = [
  { num: '01', name: 'Equity and debt financing', copy: 'Including pre-Seed, Seed, Series A/B/C and beyond, convertible instruments, SAFEs, and venture debt.' },
  { num: '02', name: 'Commercial contracts', copy: 'MSAs, licensing agreements, and strategic partnership arrangements.' },
  { num: '03', name: 'Employment documentation', copy: 'Contractor agreements, executive contracts, and ESOP design and implementation.' },
  { num: '04', name: 'Product, platform, data, and privacy documentation' },
  { num: '05', name: 'Group structuring', copy: 'Reorganisations and adjusted set-ups for evolving business needs.' },
  { num: '06', name: 'Corporate housekeeping and governance' },
  { num: '07', name: 'International expansion and subsidiary setup' },
  { num: '08', name: 'IP protection, licensing, and technology agreements' },
  { num: '09', name: 'M&A, corporate transactions, and due diligence' },
]

const WORK_LINE = growthLine([0.12, 0.31, 0.5, 0.69, 0.88], [0.93, 0.05], 5, 0.045)
const EXPERTISE_LINE = growthLine([0.115, 0.2113, 0.3075, 0.4038, 0.5, 0.5963, 0.6925, 0.7888, 0.885], [0.95, 0.05], 11, 0.02)

export default function Companies() {
  const [look, setLook] = useStoredChoice('companies-look', ['tan-waves', 'waves'], 'tan-waves')
  const [line, setLine] = useStoredChoice('companies-line', ['page', 'orange'], 'page')
  const [achieveLayout, setAchieveLayout] = useStoredChoice('achieve-view', ACHIEVE_IDS, 'matrix')
  const [workLayout, setWorkLayout] = useStoredChoice('work-view', WORK_IDS, 'split')
  useEffect(() => startAudienceMotion(), [])

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <main id="main" tabIndex={-1} className="audience-page" data-look={look} data-line={line} style={ART}>

      <div className="pg-scene">
          <section className="hero" aria-labelledby="hero-title">
              <div className="pg-sky" aria-hidden="true" />

              <div className="pg-photo" aria-hidden="true" />
              <div className="hero-noise" aria-hidden="true" />
              <div className="scene-ground" aria-hidden="true" />
              <svg className="pg-ridge" viewBox="0 0 1443 658" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path className="pg-ridge__land" d="M0 0C2.5 1.16667 7.7 3.7 8.5 4.5C9.5 5.5 10.5 8 12 9C13.5 10 16.5 13.5 17 15C17.5 16.5 20 19 21.5 20C23 21 30 25.5 30.5 27C30.9 28.2 31 29.8333 31 30.5L33.5 32.5L35.5 33L39 37V39L47 43.5L47.5 46.5C50.6667 47.8333 57.2 50.7 58 51.5C58.8 52.3 58.6667 53.5 58.5 54H62C63.3333 55 66.1 57.2 66.5 58C67 59 67.5 59.5 68.5 59.5C69.5 59.5 70.5 59.5 72 60.5C73.5 61.5 77 63 79 63C81 63 84 63.5 85.5 64C87 64.5 88.5 65.5 90.5 65.5C92.5 65.5 94.5 67.5 94.5 69.5C94.5 71.1 95.8333 73.1667 96.5 74C97 74.8333 97.8 76.9 97 78.5C96 80.5 98 82 97 83.5C96 85 94 86.5 94 87.5C94 88.5 95.5 89 96.5 90.5C97.5 92 97.5 92.5 97.5 94C97.5 95.5 97 98.5 97.5 98.5H103C103.5 98.6667 104.6 99.2 105 100C105.5 101 106 102 106 103C106 104 105 107 107.5 108C110 109 111 109.5 111.5 111L112 112.5C113.833 112.667 117.9 113.2 119.5 114C121.5 115 123 113.5 124.5 114C126 114.5 130.5 120 131.5 123.5C134.5 123.5 138.5 125.5 140 126C141.5 126.5 141 124 142.5 124C144 124 151 124.5 156.5 127C162 129.5 161.5 127.5 164.5 129C166.9 130.2 168.833 132.833 169.5 134V135.5C169.5 136.5 171.5 136.5 172 137C172.5 137.5 175 139.5 175 142C175 144 175.667 144.833 176 145C176.333 145.667 177.1 147.4 177.5 149C180 150 181.5 152.5 181.5 153.5C181.5 154.5 180 155 180 156C180 157 180 157.5 181.5 158.5C183 159.5 188.5 166 189.5 168.5C190.5 171 191 171.5 192.5 173C193.7 174.2 193.667 176.5 193.5 177.5C193.5 177.833 193.7 178.7 194.5 179.5C195.5 180.5 197.5 181.5 197.5 182.5V184C198.667 184 201.4 184.3 203 185.5C205 187 204.5 187 207.5 187.5C209.9 187.9 211.833 189.667 212.5 190.5C213.667 190.333 216.1 190.2 216.5 191C217 192 217.5 192 219.5 193C221.5 194 224 197 224.5 199C224.9 200.6 225 202 225 202.5H228.5C230.667 204.167 235.2 207.9 236 209.5C236.8 211.1 238 214.167 238.5 215.5L242.5 220V225.5L241.5 226L238.5 225.5C239 226.167 240.2 227.7 241 228.5C241.8 229.3 242 230.167 242 230.5C243 230.833 245.3 232.1 246.5 234.5C252 234.5 254.5 234 256.5 234.5C258.5 235 263.5 236 264 237.5C264.4 238.7 266.167 242.333 267 244H281.5C282.667 244.667 285.2 246.1 286 246.5C287 247 291.5 250.5 291.5 253C291.5 255 291.833 255.833 292 256L295.5 261L295 262.5C295.5 263.333 296.6 265.2 297 266C297.5 267 298.5 266.5 299.5 267C300.5 267.5 304.5 270 305.5 273.5C306.5 277 307 278 309 281.5C310.6 284.3 311.333 286.667 311.5 287.5H313C314 288.167 316 290 316 292C316 294.5 316.5 301 319 304C321.5 307 325 308.5 326 310.5C327 312.5 327.5 315.5 327 316C326.5 316.5 325 319 322 320C321.6 320.8 322.167 321.667 322.5 322C323 322.333 323.9 323.4 323.5 325C325.9 325.8 326.833 327.333 327 328L329 330.5V332.5C330.167 332.167 332.7 331.6 333.5 332C334.3 332.4 335.167 333.167 335.5 333.5L336 335C336.833 334.667 338.9 334.4 340.5 336C342.5 338 346.5 342 347.5 342C348.5 342 350.5 341.5 352.5 342C354.5 342.5 357 343.5 357.5 345C358 346.5 360.5 351 363.5 351C366.5 351 369.5 349.5 371 350.5C372.5 351.5 375 355 381.5 357.5C388 360 392.5 361.5 394 364C394.5 365.5 394.5 364.5 396 366C397.5 367.5 401 374 404 375C406.4 375.8 407.667 378.667 408 380C407.833 382.167 408.2 387 411 389C416 388.5 421 390.5 424.5 395C425.5 396 426 395 427 394C427.8 393.2 430.333 392.333 431.5 392C432.167 392 433.8 392.1 435 392.5C436.5 393 436.74 390.5 439 391.5C441.26 392.5 447.5 396.5 449.5 401C451.9 401 453.167 402 453.5 402.5C456.833 405.833 462 412.333 465 413C469.5 414 473 412.5 474.5 411.5C475.667 410.333 478.7 408.5 481.5 410.5C485 413 489.5 415.5 491.5 417.5C492.5 418.5 494 416.5 495.5 416.5C497 416.5 505 416 510 421.5C515 427 514 425 516 425.5C518 426 519 426 521 427C521.8 427.4 522.667 427.167 523 427C523 426.833 523.3 426.5 524.5 426.5C525.7 426.5 527 426.833 527.5 427L527 428.5C527.5 428.167 528.8 427.4 530 427L533 426C533.5 425.5 534.8 424.3 536 423.5C537.2 422.7 540.5 421.833 542 421.5L545 419.5H550L551.5 420.5L554.5 421C556 419.833 559.7 417.4 562.5 417C565.3 416.6 568.333 416.833 569.5 417L574.5 417.5C576.167 417.5 579.8 417.3 581 416.5C582.2 415.7 582.833 414.833 583 414.5C583.667 414 585.6 413 588 413C591 413 594.5 410 596 410C597.5 410 598.5 411 602.5 410C606.5 409 604 408 606 406C608.667 403.167 614.5 397.4 616.5 397C619 396.5 621.5 397.5 624 396.5C626.5 395.5 629 390 632.5 390C636 390 640 390 640.5 389C641 388 644.5 380.5 646 380C647.5 379.5 657.5 374.5 660 374.5C662.5 374.5 665.5 376.5 668.5 375.5C671.5 374.5 676.5 370.5 678.5 370.5H685C687.167 366.833 693 359.5 699 359.5H707.5C707.333 358.5 707.7 356.5 710.5 356.5C714 356.5 723 353.5 724.5 350.5C726 347.5 728 344.5 730 344C731.5 342.5 732.5 341.5 733.5 341.5C734.5 341.5 742 336 742.5 333C743 330 742.5 323.5 743.5 321.5C744.5 319.5 747 314 752.5 315.5C754.323 315.997 756.266 316.395 758.059 316.705C761.6 317.2 765.4 316.1 769 314.9C775.5 312.8 782.4 312.2 789 313.6C793.8 314.6 797.1 317 800.5 320.1C805.2 324.3 809.8 326.2 815.5 326.9C821.9 327.7 827.6 326.4 833.5 328.6C838.4 330.4 842.2 332.1 846 333.5C847.5 333.667 851 334 853 334C855.5 334 861 337 862 340C867 340 870 339.5 872.5 341.5C875 343.5 877.5 346 879.5 347C881.5 348 885 353 885.5 355.5C885.9 357.5 886 361 886 362.5C888.167 363.333 892.7 365.2 893.5 366C894.3 366.8 895.5 369 896 370C897.167 371 899.5 373.6 899.5 376C899.5 378.4 899.833 380.667 900 381.5C901.333 382.333 904.2 384.5 905 386.5C906 379.5 906 375.5 906 373C906 371 909.333 365.5 911 363C910.667 359.333 910.3 351.4 911.5 349C910.3 345.8 911 343.667 911.5 343L914 340V339L917 335.5C916.5 333.5 915.7 329.1 916.5 327.5C917.5 325.5 917.5 323.5 921.5 322.5C921 315.5 921 314.5 921.5 313.5C922 312.5 930 308.5 936.5 309C943 309.5 943 311 946.5 311C950 311 953 308.5 954.5 309C956 309.5 957.5 311 960 313.5C963.5 314 965 317.5 966 318.5C967.333 318.667 970.2 318.6 971 317C972 315 974 313.5 976.5 315L981.5 318C981.833 316.167 982.6 312.3 983 311.5C982.2 310.3 983.333 308.667 984 308C983.833 307.333 983.9 305.9 985.5 305.5C987 302.5 987 302.5 989 302.5C990.6 302.5 993.333 302.833 994.5 303C994.5 302.5 994.7 301.2 995.5 300C996.5 298.5 996.5 297 998 297H1007.5C1010.5 297 1012.5 299 1015.5 300C1018.5 301 1018 299.5 1020 299C1022 298.5 1023.5 298 1025.5 298H1030.5L1032 300.5C1034.83 302.333 1041.2 306.4 1044 308C1047.5 310 1050 311.5 1052 313.5C1054 315.5 1065 320 1068 321.5C1071 323 1073 322.5 1074 323.5C1075 324.5 1086.5 335 1092 336.5C1097.5 338 1109.5 335.5 1113 336C1115.8 336.4 1119.17 336.833 1120.5 337C1121.33 336.667 1123.2 336.1 1124 336.5C1124.8 336.9 1125.67 337 1126 337C1126.17 336.5 1126.7 335.4 1127.5 335C1128.5 334.5 1128.5 333 1130.5 333.5C1132.1 333.9 1134.5 334.333 1135.5 334.5C1138.17 334.833 1144.3 335.3 1147.5 334.5C1151.5 333.5 1155 332 1158 332.5C1160.4 332.9 1165.33 334 1167.5 334.5C1171.83 332.833 1181.1 329.2 1183.5 328C1185.9 326.8 1188.83 326.833 1190 327L1193 326L1200 327C1202.33 326.833 1207.4 326.6 1209 327C1211 327.5 1267.5 337 1274 338C1280.5 339 1282 336.5 1288 338.5C1294 340.5 1302 341.5 1308.5 342C1315 342.5 1322.5 341.5 1326 342C1329.5 342.5 1332 340.5 1336.5 342C1341 343.5 1360 350 1369 355C1376.2 359 1382 358.333 1384 357.5C1388.67 355.833 1398.7 352.3 1401.5 351.5C1404.3 350.7 1408.67 351.167 1410.5 351.5C1416.5 354.667 1431.3 363.9 1442.5 375.5H1443V658H0V0Z" />
              </svg>

              <div className="hz-trail pg-trail" aria-hidden="true">
                  <svg className="hz-trail__svg js-draw" viewBox="0 0 1443 658" preserveAspectRatio="none" focusable="false">
                      <path className="hz-trail__path" d="M0.0 398.7 3.0 397.8 6.0 397.0 9.0 396.2 12.0 395.5 15.0 394.8 18.0 394.3 21.0 393.8 24.0 393.4 27.0 393.2 30.0 392.4 33.0 391.6 36.0 391.1 39.0 390.7 42.0 390.4 45.0 390.3 48.0 390.1 51.0 390.0 54.0 389.8 57.0 389.7 60.0 389.4 63.0 389.1 66.0 388.7 69.0 388.1 72.0 387.3 75.0 386.4 78.0 385.3 81.0 384.2 84.0 383.0 87.0 381.8 90.0 380.7 93.0 379.6 96.0 378.7 99.0 377.9 102.0 377.3 105.0 376.8 108.0 376.5 111.0 376.2 114.0 376.1 117.0 375.9 120.0 375.8 123.0 375.6 126.0 375.4 129.0 375.2 132.0 374.9 135.0 374.6 138.0 374.4 141.0 374.1 144.0 373.8 147.0 373.5 150.0 373.3 153.0 373.1 156.0 372.9 159.0 372.8 162.0 372.7 165.0 372.7 168.0 372.6 171.0 372.6 174.0 372.5 177.0 372.3 180.0 372.1 183.0 371.8 186.0 371.4 189.0 370.9 192.0 370.2 195.0 369.4 198.0 368.5 201.0 367.6 204.0 366.6 207.0 365.7 210.0 364.8 213.0 364.0 216.0 363.3 219.0 362.8 222.0 362.3 225.0 361.9 228.0 361.6 231.0 361.4 234.0 361.3 237.0 361.4 240.0 361.4 243.0 361.6 246.0 361.7 249.0 361.9 252.0 362.0 255.0 362.0 258.0 362.1 261.0 362.1 264.0 362.2 267.0 362.5 270.0 362.8 273.0 363.2 276.0 363.8 279.0 364.4 282.0 365.1 285.0 365.9 288.0 366.7 291.0 367.5 294.0 368.4 297.0 369.1 300.0 369.8 303.0 370.2 306.0 370.6 309.0 370.9 312.0 371.1 315.0 371.2 318.0 371.3 321.0 371.3 324.0 371.2 327.0 370.9 330.0 370.6 333.0 370.1 336.0 369.6 339.0 369.1 342.0 368.5 345.0 367.9 348.0 367.1 351.0 366.3 354.0 365.5 357.0 364.5 360.0 363.5 363.0 362.3 366.0 360.9 369.0 359.3 372.0 357.5 375.0 355.6 378.0 353.5 381.0 351.3 384.0 349.0 387.0 346.8 390.0 344.7 393.0 342.9 396.0 341.3 399.0 340.1 402.0 338.9 405.0 337.9 408.0 336.9 411.0 336.2 414.0 335.5 417.0 334.9 420.0 334.5 423.0 334.5 426.0 334.4 429.0 334.4 432.0 334.6 435.0 335.3 438.0 336.1 441.0 336.8 444.0 337.6 447.0 338.6 450.0 339.5 453.0 340.3 456.0 341.0 459.0 341.6 462.0 342.3 465.0 343.1 468.0 344.1 471.0 345.0 474.0 345.9 477.0 346.7 480.0 347.2 483.0 347.7 486.0 348.1 489.0 348.2 492.0 347.8 495.0 347.6 498.0 347.7 501.0 348.3 504.0 349.1 507.0 351.1 510.0 353.8 513.0 357.1 516.0 360.2 519.0 363.2 522.0 366.0 525.0 368.7 528.0 371.5 531.0 373.9 534.0 376.2 537.0 378.4 540.0 380.5 543.0 382.4 546.0 384.1 549.0 385.8 552.0 387.1 555.0 387.9 558.0 387.9 561.0 387.4 564.0 385.7 567.0 383.3 570.0 380.5 573.0 377.9 576.0 375.7 579.0 373.6 582.0 371.6 585.0 369.7 588.0 368.3 591.0 367.2 594.0 366.1 597.0 365.1 600.0 364.2 603.0 363.3 606.0 362.2 609.0 361.0 612.0 359.6 615.0 358.2 618.0 356.5 621.0 354.7 624.0 352.8 627.0 350.8 630.0 348.8 633.0 346.9 636.0 345.1 639.0 343.4 642.0 341.8 645.0 340.3 648.0 338.9 651.0 337.6 654.0 336.4 657.0 335.2 660.0 334.0 663.0 332.8 666.0 331.6 669.0 330.6 672.0 329.9 675.0 330.1 678.0 330.6 681.0 331.3 684.0 332.1 687.0 333.0 690.0 334.2 693.0 335.7 696.0 337.2 699.0 338.9 702.0 340.6 705.0 342.3 708.0 344.1 711.0 346.0 714.0 347.9 717.0 349.8 720.0 351.8 723.0 353.9 726.0 356.1 729.0 358.4 732.0 360.0 735.0 361.5 738.0 363.0 741.0 364.4 746.0 364.3 749.0 366.0 752.0 368.1 755.0 369.7 758.0 371.2 761.0 372.8 764.0 374.1 767.0 375.0 770.0 376.8 773.0 377.9 776.0 379.3 779.0 380.2 782.0 381.9 785.0 384.3 788.0 386.0 791.0 387.1 794.0 390.0 797.0 391.7 800.0 393.0 803.0 395.1 806.0 395.8 809.0 396.7 812.0 399.8 815.0 402.1 818.0 404.9 821.0 407.1 824.0 409.8 827.0 411.9 830.0 413.7 833.0 415.0 836.0 415.9 839.0 416.9 842.0 418.9 845.0 420.2 848.0 421.2 851.0 423.0 854.0 426.1 857.0 426.9 860.0 427.6 863.0 428.2 866.0 428.2 869.0 426.0 872.0 424.5 875.0 425.5 878.0 426.6 881.0 428.0 884.0 429.4 887.0 431.0 890.0 433.3 893.0 433.9 896.0 433.1 899.0 433.5 902.0 433.7 905.0 433.6 908.0 434.6 911.0 435.5 914.0 436.4 917.0 437.2 920.0 439.2 923.0 440.2 926.0 441.9 929.0 441.8 932.0 441.4 935.0 440.8 938.0 439.3 941.0 439.1 944.0 438.7 947.0 438.0 950.0 437.2 953.0 436.7 956.0 436.3 959.0 435.7 962.0 436.2 965.0 436.3 968.0 434.5 971.0 432.0 974.0 429.3 977.0 428.0 980.0 426.2 983.0 426.4 986.0 426.9 989.0 426.7 992.0 426.9 995.0 425.7 998.0 426.6 1001.0 425.5 1004.0 425.1 1007.0 424.2 1010.0 420.9 1013.0 417.5 1016.0 414.6 1019.0 413.3 1022.0 412.3 1025.0 410.8 1028.0 410.4 1031.0 410.3 1034.0 410.8 1037.0 410.6 1040.0 409.2 1043.0 407.3 1046.0 405.4 1049.0 403.7 1052.0 400.1 1055.0 396.8 1058.0 394.1 1061.0 389.7 1064.0 387.1 1067.0 383.2 1070.0 380.0 1073.0 378.8 1076.0 378.1 1079.0 377.1 1082.0 374.8 1085.0 373.1 1088.0 371.0 1091.0 368.5 1094.0 365.3 1097.0 361.9 1100.0 358.0 1103.0 357.1 1106.0 355.9 1109.0 350.5 1112.0 348.8 1115.0 347.1 1118.0 345.4 1121.0 342.3 1124.0 338.9 1127.0 335.5 1130.0 332.3 1133.0 330.2 1136.0 326.9 1139.0 323.8 1142.0 319.3 1145.0 316.2 1148.0 313.4 1151.0 311.1 1154.0 310.0 1157.0 307.3 1160.0 304.7 1163.0 301.8 1166.0 298.5 1169.0 293.6 1172.0 291.5 1175.0 289.9 1178.0 288.1 1181.0 285.8 1184.0 282.7 1187.0 279.2 1190.0 275.6 1193.0 272.2 1196.0 268.1 1199.0 264.1 1202.0 261.3 1205.0 258.8 1208.0 256.2 1211.0 252.9 1214.0 248.4 1217.0 245.0 1220.0 241.9 1223.0 238.8 1226.0 235.7 1229.0 233.0 1232.0 230.8 1235.0 228.6 1238.0 226.2 1241.0 223.9 1244.0 221.4 1247.0 218.5 1250.0 215.6 1253.0 212.7 1256.0 211.9 1259.0 211.5 1262.0 209.7 1265.0 206.8 1268.0 204.6 1271.0 204.5 1274.0 203.5 1277.0 200.8 1280.0 198.3 1283.0 196.5 1286.0 194.9 1289.0 192.8 1292.0 189.7 1295.0 186.6 1298.0 184.1 1301.0 182.0 1304.0 179.4 1307.0 174.6 1310.0 170.9 1313.0 169.0 1316.0 166.8 1319.0 162.6 1322.0 158.2 1325.0 155.8 1328.0 153.9 1331.0 152.1 1334.0 150.0 1337.0 147.6 1340.0 145.2 1343.0 142.7 1346.0 140.5 1349.0 139.2 1352.0 139.0 1355.0 138.9 1358.0 138.2 1361.0 137.0 1364.0 134.9 1367.0 132.6 1370.0 129.9 1373.0 127.0 1376.0 124.0 1379.0 122.1 1382.0 120.9 1385.0 119.2 1388.0 116.8 1391.0 114.5 1394.0 112.1 1397.0 109.8 1400.0 107.8 1402.9 106.0 1405.7 104.2 1408.6 105.2 1411.5 104.7 1414.3 103.5 1417.2 101.8 1420.1 100.3 1422.9 98.1 1425.8 95.1 1428.7 93.4 1431.5 91.9 1434.4 90.9 1437.3 91.3 1440.1 90.0 1443.0 89.1" />
                  </svg>
                  <span className="hz-trail__point" style={{ '--x': '20.79%', '--y': '56.20%' }} />
                  <span className="hz-trail__point" style={{ '--x': '52.67%%', '--y': '56.57%%' }} />
                  <span className="hz-trail__point" style={{ '--x': '81.91%', '--y': '43.27%' }} />
                  <span className="hz-trail__point" style={{ '--x': '94.39%', '--y': '20.71%' }} />
              </div>
              <span className="scene-spine scene-spine--hero" aria-hidden="true" />
              <div className="hero-content">
                  <p className="pg-eyebrow reveal">For companies</p>
                  <h1 className="hero-title reveal" id="hero-title">
                      Legal foundations that <br />support your growth.
                  </h1>
                  <p className="hero-tagline reveal">Structure, contracts and compliance built for organisations scaling across teams, products and markets.</p>
                  <a className="primary-cta pg-btn reveal" href="#contact">
                      <span>Book a consultation</span>
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M5 10h10M11 6l4 4-4 4" />
                      </svg>
                  </a>
              </div>
          </section>
          <section className="scene-intro" aria-label="For companies – introduction">
              <span className="scene-spine scene-spine--intro" aria-hidden="true" />
              <div className="scene-intro__inner">
                  <p className="scene-intro__lead io-reveal">As a company, your focus is on building, scaling, and staying ahead in your market.</p>
                  <p className="scene-intro__body io-reveal">From commercial contracts and employment to group structuring, financing, and international expansion, we help you build strong legal foundations, reduce risk, and keep your business moving forward.</p>
              </div>
          </section>
      </div>

      <section className="aud-help" id="what-we-help" data-layout={achieveLayout} aria-labelledby="aud-help-title">
          <header className="aud-help__head">
              <h2 className="aud-help__title" id="aud-help-title">What we help you achieve</h2>
              <p className="aud-help__lede">{ACHIEVE_INTRO}</p>
          </header>
          {achieveLayout === 'matrix' ? (
              <OutcomeMatrix items={ACHIEVE} />
          ) : achieveLayout === 'selector' ? (
              <OutcomeSelector items={ACHIEVE} />
          ) : (
              <ul className="aud-help__grid">
                  {ACHIEVE.map((item) => (
                      <li className="aud-help__item" key={item.text}>
                          <span className="aud-help__rule" aria-hidden="true" />
                          <h3 className="aud-help__name">{item.label}</h3>
                          <p>{item.text}</p>
                      </li>
                  ))}
              </ul>
          )}
      </section>

      <section className="aud-work aud-work--companies" data-layout={workLayout} aria-labelledby="aud-work-title">
          <header className="aud-work__head">
              <h2 className="aud-work__title" id="aud-work-title">How we work with companies</h2>
          </header>
          {workLayout === 'split' ? <WorkSplit steps={WORK_STEPS} /> : <GrowthJourney line={WORK_LINE} steps={WORK_STEPS} variant="work" />}
      </section>

      <section className="aud-expertise aud-expertise--journey" aria-labelledby="aud-expertise-title">
          <div className="aud-expertise__copy">
              <h2 className="aud-expertise__title" id="aud-expertise-title">Our Expertise</h2>
              <p>Our work is designed to support opportunity, strengthen decisions, and enable sustainable success.</p>
          </div>
          <GrowthJourney line={EXPERTISE_LINE} steps={EXPERTISE_STEPS} variant="expertise" />
      </section>

      <section className="aud-grow" id="contact" aria-labelledby="aud-grow-title">
          <div className="aud-grow__inner">
              <h2 className="aud-grow__title" id="aud-grow-title">Want to Grow {NB}Together?</h2>
              <Link className="aud-grow__btn pg-btn btn--solid" to="/contact">
                  <span>Contact us</span>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M5 10h10M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
              </Link>
          </div>
          <div className="footer-ridge" aria-hidden="true">

              <div className="grow-sky" />
              <img className="footer-ridge__overlay" src={`${IMG}footer.svg`} width="1440" height="437" alt="" loading="lazy" decoding="async" />
          </div>
      </section>
      <div className="aud-looks">
          <LayoutPills achieve={achieveLayout} setAchieve={setAchieveLayout} work={workLayout} setWork={setWorkLayout} />
          <ChoicePill className="pg-look" label="Hero" aria="Hero background" options={LOOKS} value={look} onChange={setLook} />
          <ChoicePill className="pg-line" label="Line" aria="Glowing line colour" options={LINES} value={line} onChange={setLine} />
      </div>
      </main>
    </>
  )
}
