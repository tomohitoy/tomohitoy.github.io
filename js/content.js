/**
 * Content for Tomohito Yamazaki's website
 * All text content in Japanese and English. Pure data, no logic.
 *
 * Source of truth: PROFILE.md. Update PROFILE.md first, then mirror it here.
 *
 * Structure per language:
 *   meta / languageSwitcher / ui  - page-level strings
 *   profile                       - hero (name, reading, main affiliations,
 *                                   then smaller sub affiliations)
 *   sections[]                    - rendered in order; `nav` is the menu label,
 *                                   `id` is the in-page anchor (#id)
 *   footer
 */

const siteContent = {
    // Japanese content
    ja: {
        meta: {
            title: '山﨑 智仁 | Tomohito Yamazaki | Research-Practitioner',
            description: '山﨑 智仁 (やまざき ともひと)のプロフィール，活動内容，連絡先をまとめたポートフォリオサイト'
        },
        languageSwitcher: {
            ja: '日本語',
            en: 'English',
            ai: 'AI向け'
        },
        ui: {
            menuOpen: 'メニュー',
            menuClose: '閉じる'
        },
        profile: {
            name: '山﨑 智仁',
            reading: 'やまざき ともひと / Tomohito Yamazaki',
            affiliations: [
                '東京都市大学 創発デザイン工学環設置準備室 講師',
                '<a href="https://hokkisha.or.jp/">一般社団法人発起社</a> 代表理事',
                'ヒロック初等部中等部 リサーチャー'
            ],
            // Secondary affiliations, shown smaller below the main titles
            subAffiliations: [
                '慶應義塾大学大学院政策・メディア研究科 後期博士課程',
                '拓殖大学工学部 非常勤講師',
                '早稲田大学人間科学部 教育コーチ'
            ]
        },
        sections: [
            {
                id: 'news',
                nav: '新着',
                title: '新着情報',
                subtitle: "What's New",
                lead: '最新の活動や業績についてお知らせします．',
                content: `
                    <ul class="kv-list">
                        <li>
                            <time class="kv-list__key" datetime="2026-12-18">2026年12月18日</time>
                            <p class="kv-list__value">教育専門誌『教職研修』2027年1月号（教育開発研究所，p.30）に，<a href="#research">寄稿記事</a>「『多様な子ども』支援とAI—AIと『自分づくり』を保障する」（特集1「AIと変わる世界、学校の未来」）が掲載されました．</p>
                        </li>
                        <li>
                            <time class="kv-list__key" datetime="2026-12-09">2026年12月9日</time>
                            <p class="kv-list__value"><a href="#research">研究業績</a>に新たに5件を追加しました（国際誌論文1件，ICQE2026 フルペーパー，口頭発表1件，WALS2026 Teacher Talk 3件）．</p>
                        </li>
                    </ul>
                `
            },
            {
                id: 'bio',
                nav: '経歴',
                title: '経歴',
                subtitle: 'Biography',
                content: `
                    <ul class="kv-list">
                        <li><span class="kv-list__key">2011年3月</span><span class="kv-list__value">慶應義塾大学環境情報学部 卒業</span></li>
                        <li><span class="kv-list__key">2013年3月</span><span class="kv-list__value">慶應義塾大学大学院政策・メディア研究科 修士課程 修了（CBプログラム）</span></li>
                        <li><span class="kv-list__key">2013年4月 - 2025年3月</span><span class="kv-list__value">慶應義塾大学SFC研究所 上席所員</span></li>
                        <li><span class="kv-list__key">2015年4月 - 2021年3月, 2024年9月 - 2025年3月</span><span class="kv-list__value">特定非営利活動法人東京コミュニティスクール初等部 教育スタッフ</span></li>
                        <li><span class="kv-list__key">2022年9月</span><span class="kv-list__value">慶應義塾大学大学院政策・メディア研究科 後期博士課程 入学</span></li>
                        <li><span class="kv-list__key">2023年9月 - 現在</span><span class="kv-list__value">早稲田大学人間科学部(通信課程) 教育コーチ</span></li>
                        <li><span class="kv-list__key">2024年9月 - 現在</span><span class="kv-list__value">拓殖大学工学部 非常勤講師</span></li>
                        <li><span class="kv-list__key">2025年4月 - 現在</span><span class="kv-list__value">ヒロック初等部中等部 リサーチャー</span></li>
                        <li><span class="kv-list__key">2026年4月 - 現在</span><span class="kv-list__value">東京都市大学 創発デザイン工学環設置準備室 講師</span></li>
                    </ul>
                `
            },
            {
                id: 'research',
                nav: '研究',
                title: '研究',
                subtitle: 'Research',
                lead: '学習者の認知プロセスやメタ認知を，データと記述の両側面で研究しています．',
                content: `
                    <p>実証的研究：CBTプラットフォームを開発し，教育データマイニングによって，認知プロセスとメタ認知の研究をしています．</p>
                    <p>仮説生成的研究：教育現場でのアクションリサーチやエスノグラフィー，構成主義的グラウンデッド・セオリーなどで，教師と児童生徒の関わりを研究しています．</p>

                    <h3>児童生徒の認知プロセスとメタ認知</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">国際学会ポスター発表</span>Yamazaki, T. & Imai, M. (2024), <a href="https://drive.google.com/file/d/1pJ-7hTnyoHRn6RWoAJArGa6D7E3vypL_/view?usp=sharing">Differential Metacognitive Activation in Intuitive versus Reflective Thinking in Classroom Assessment Test</a>, Poster presented at 46th Annual Meeting of the Cognitive Science Society (CogSci 2024), Rotterdam, Netherland, Jul. 2024.</li>
                        <li><span class="pub-type">国際学会フルペーパー口頭発表（査読付き）</span>Yamazaki, T, Imai, M (2023), <a href="https://ieeexplore.ieee.org/document/10398302/">A Cognitive and Metacognitive Diagnostic Assessment System: TATSUJIN Test ICT</a>, Paper Presented at <em>2023 IEEE International Conference on Engineering, Technology & Education (TALE)</em>, Auckland, New Zealand, 2023</li>
                    </ul>

                    <h3>教師と児童生徒の関わり</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">国際学会フルペーパー口頭発表（査読付き）</span>Yamazaki, T. (2027). <a href="https://researchmap.jp/tomohitoy/published_papers/55436512">‘mitory’: A Participatory Ethnography Platform for Capturing Teachers’ Scaffolding and Fading Strategies</a>. In: Ohsaki, A., Mochizuki, T., Eagan, B. (eds) Advances in Quantitative Ethnography. ICQE 2026. Communications in Computer and Information Science, vol 3227. Springer, Cham. <a href="https://doi.org/10.1007/978-3-032-44026-6_11">https://doi.org/10.1007/978-3-032-44026-6_11</a></li>
                        <li><span class="pub-type">査読付き論文，国際論文誌</span>Yamazaki T (2026), "<a href="https://researchmap.jp/tomohitoy/published_papers/54901815">Broadening science inquiry: a longitudinal lesson study on scaffolding Gen-taiken (living experience) in a Japanese microschool</a>". International Journal for Lesson and Learning Studies, Vol. 15 No. 4 pp. 484–500, doi: <a href="https://doi.org/10.1108/IJLLS-02-2026-0064">https://doi.org/10.1108/IJLLS-02-2026-0064</a></li>
                        <li><span class="pub-type">国際学会，TeacherTalk 口頭発表</span>Hagiwara, T., & Yamazaki, T. (2026). Transferring a Science Scaffolding Framework to Local Historical Inquiry: A Japanese Microschool Case Study. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">国際学会，TeacherTalk 口頭発表</span>Yamada, N., & Yamazaki, T. (2026). "Low Floor, High Ceiling" in Early Primary Writing Lessons: A Case Study on UDL Support Options. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">国際学会，TeacherTalk 口頭発表</span>Gokita, Y., & Yamazaki, T. (2026). Overcoming the "Language Wall" for Invisible Organ Systems: A Case Study of Visualization and Simulation Experiments. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">国際学会フルペーパー口頭発表（査読付き）</span>Yamazaki, T (2024), Opening the Door to Science: Designing Activities and Scaffolding Questions for Inquiry-Based Science Learning in Primary Micro-Schools, Paper Accepted for Oral Presentation at World Association of Lesson and Learning Studies 2025 (WALS2025), Hiroshima, Japan, Nov. 2025</li>
                        <li>Iba T, Ichikawa C, Sakamoto M, Yamazaki T (2011), Pedagogical Patterns for Creative Learning, Paper Presented at 18th Conference on Pattern Language of Programs, Portland(OR, US), Oct., 2011</li>
                    </ul>

                    <h3>寄稿記事</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">教育専門誌，寄稿記事</span>山﨑智仁（2026）「『多様な子ども』支援とAI—AIと『自分づくり』を保障する」『教職研修』2027年1月号（特集1「AIと変わる世界、学校の未来」），p.30，教育開発研究所．</li>
                    </ul>

                    <h3>その他</h3>
                    <ul class="pub-list">
                        <li>Onozuka R, Yamazaki T, Kokuryo J (2016), Redefiners of Discipline Borders: A Bayesian Detection Method for Conceptual Changes in Scientific Knowledge, Poster Presented at The 2016 International Conference on Information Systems (ICIS 2016), Dublin(Ireland), Dec., 2016</li>
                        <li>Sugimoto N, Kawai N, Yoshiyama T, Yamamoto Y, Yamazaki T, Shirai C, Fujimoto Y (2015), PSS38. A Retrospective Cohort Study to investigate actual treatment for Glaucoma using a Japanese Healthcare Database, Value in Health , Volume 18 , Issue 3 , A185</li>
                        <li>Asami Y, Kuribayashi K, Hoshino Y, Yamamoto Y, Nagayasu S, Yamazaki T, Fujimoto Y (2015), PMH5. A Retrospective Cohort study using claims database to investigate the actual situation in treatment of Panic Disorder in Japan, Value in Health , Volume 18 , Issue 3 , A115</li>
                        <li>Kawabata I, Ii Y, Yamamoto Y, Yamazaki T, Fujimoto Y (2015) PSY11. The actual clinical use of Antifungal Drugs in Patients who received Hematopoietic Stem Cell Transplantation in Japan: a retrospective database study, Value in Health , Volume 18 , Issue 3 , A293</li>
                    </ul>

                    <h3>招待講演</h3>
                    <ul class="pub-list">
                        <li>2019年11月30日 QuickClickで生まれる探究する学び　未来の教室 in 明日の教室，『明日の教室 特別セッション 関西私立校のICT活用実践』にて招待講演　京都橘大学</li>
                        <li>2022年10月14日 So You Think You Can't Innovate? Think Again: bridge learning "Connecting Teachers by Building Community of Learner-Centered Practice", at Labuan Matriculation College, Malaysia, Oct. 14th 2022</li>
                    </ul>
                `
            },
            {
                id: 'teaching',
                nav: '授業',
                title: '担当講義・授業',
                subtitle: 'Teaching',
                lead: '小学校から大学まで，幅広くプログラミング教育や探究型の学習を実践しています．',
                content: `
                    <h3>拓殖大学工学部</h3>
                    <ul>
                        <li>2024年度後期
                            <ul>
                                <li>オープンソースソフトウェア (オンデマンド)</li>
                            </ul>
                        </li>
                        <li>2025年度後期
                            <ul>
                                <li>オープンソースソフトウェア (オンデマンド)</li>
                                <li>情報コミュニケーション技術 (対面)</li>
                            </ul>
                        </li>
                        <li>2026年度前期
                            <ul>
                                <li>情報コミュニケーション技術 (対面)</li>
                            </ul>
                        </li>
                        <li>2026年度後期
                            <ul>
                                <li>オープンソースソフトウェア (オンデマンド)</li>
                            </ul>
                        </li>
                    </ul>

                    <h3>ヒロック中等部</h3>
                    <ul>
                        <li>2025年度
                            <ul>
                                <li>STEAMⅢ</li>
                            </ul>
                        </li>
                        <li>2026年度
                            <ul>
                                <li>STEAMⅢ, Ⅳ</li>
                            </ul>
                        </li>
                    </ul>
                `
            },
            {
                id: 'advisory',
                nav: '学校支援',
                title: '学校アドバイザリー',
                subtitle: 'School Advisory',
                lead: '教育現場での探究型学習やPBL，ICT活用を支援します．',
                content: `
                    <p>まず，学校現場での探究型学習やプロジェクト型学習のプランニング・実践・評価の方法論をご紹介する研修をしています．</p>
                    <p>さらに，研修のみならず，先生方と一緒にプランを組み立て，実践期間中のサポートやフィードバック，振り返りによる現状把握と課題発見までご一緒し，探究する学びの文化醸成をお手伝いしています．</p>

                    <h3>学校のアドバイザリー</h3>
                    <ul>
                        <li>2023年3月 - 現在 ソライスクール，キッズドームソライ学童で実践しているプロジェクト型学習・マイプロジェクトのアドバイザー @株式会社SHONAI</li>
                        <li>2023年7月 - 現在 探究テーマ学習のアドバイザー @ヒロック初等部・中等部</li>
                        <li>2024年6月 高専生・講師のイノベーションプロジェクトの外部評価者 @Labuan Matriculation College</li>
                        <li>2025年4月 高専生・講師のイノベーションプロジェクトの外部評価者 @Labuan Matriculation College</li>
                    </ul>

                    <h3>学校・先生のための研修</h3>
                    <ul>
                        <li><a href="https://tokyocs.org/5322">2019年6月16日および6月30日</a> 教員向けプログラミング的思考ワークショップ『プログラミングは，ことば．』 @東京コミュニティスクール</li>
                        <li><a href="https://tokyocs.org/7293">2020年2月16日</a>, <a href="https://tokyocs.org/7595">2020年6月13日</a>, <a href="https://tokyocs.org/11169">2023年2月25日</a>, <a href="https://tokyocs.org/11796">2023年6月17日</a> 挑戦を後押しする関わり方を学ぶための大人向けワークショップ『挑学のすすめ』 @東京コミュニティスクール</li>
                        <li>2020年9月 - 2023年1月 ブリッジラーニング：学習者中心の学びを実践するための，(1)児童生徒への理解を深め，(2)プロジェクト型学習をデザインする研修シリーズと学校の先生のためのオンラインコミュニティ</li>
                        <li>2021年7月28日 プロジェクト型学習の研修 @私立和光中学校</li>
                        <li>2023年9月8日 スーパーサイエンスハイスクール（ＳＳＨ）科学的探究クラスの科学教育・統計教育の研修 @神奈川県立平塚江南高校</li>
                        <li>2024年8月9日，2025年3月26日，5月14日，8月1日, 12月26日, 2026年4月14日 探究型学習の研修 @公立オルタナティブスクール</li>
                        <li>2025年8月30日，9月17日，10月7日, 10月14日, 11月7日, 11月15日, 2026年3月5日 PBLアドバイザー @福山暁の星女子中学校・高等学校</li>
                    </ul>

                    <h3>一般・子ども向けのワークショップ</h3>
                    <ul>
                        <li>2017年3月16日 『Minecraft(マイクラ)と Codemonkey でマイ公園・プログラミング・パーク』 @CEPiC・トレッサ横浜</li>
                        <li>2017年5月5日,6日 『「ことば」としてのプログラミング』 @白金台パソコンスクール</li>
                        <li>2017年12月9日 『速習　無料アプリを使ったホームページ作成講座』 @白金台パソコンスクール</li>
                        <li>2022年4月22日,5月11日 教員向け研修および，生徒向けインプロワークショップ @三田国際学園</li>
                    </ul>
                `
            },
            {
                id: 'consulting',
                nav: '事業支援',
                title: '事業支援',
                subtitle: 'Business Support',
                lead: '企業や組織の事業課題に対し，データ分析とユーザー調査を通じて，課題の発見から解決策の検討までを支援しています．',
                content: `

                    <ul>
                        <li>調査設計から統計解析・レポート作成まで，一貫した調査・分析支援</li>
                        <li>統計解析による施策の効果検証と予測モデルの構築</li>
                        <li>計算機科学，自然言語処理，機械学習を活用したデータマイニング</li>
                        <li>インタビューや質的調査，文化人類学的手法に基づくUXデザイン</li>
                    </ul>

                    <h3>データ分析の実績</h3>
                    <ul>
                        <li>医療スタートアップ - 製薬企業との共同研究（レセプトデータのデータマイニング）</li>
                        <li>大手予備校 - 高校教員向けマーケティング調査（調査設計・統計解析・質的分析）</li>
                        <li>大手予備校 - 大学データ活用アドバイザリー業務（調査設計・データ活用支援）</li>
                        <li>通信会社 - 顧客満足度調査（クラスター分析を活用した顧客カテゴライズ）</li>
                        <li>特殊法人 - 市場調査・経営戦略（点推定を用いた売上予測）</li>
                        <li>金融 - 顧客フィードバック分析（テキストマイニング手法による異常値検知）</li>
                        <li>食品 - 消費行動調査・分析（調査設計・統計解析）</li>
                        <li>貿易会社スタートアップラボ - ユーザー調査・分析（調査設計・統計解析）</li>
                    </ul>

                    <h3>ユーザー調査・UXデザインの実績</h3>
                    <ul>
                        <li>株式会社エキュメノポリス - 管理画面開発におけるUX設計</li>
                        <li>株式会社コンセント - マーケティング調査におけるアドバイザリー・定性調査支援</li>
                    </ul>
                `
            },
            {
                id: 'software',
                nav: '開発',
                title: 'ソフトウェア開発',
                subtitle: 'Software Development',
                lead: 'ユーザー体験に配慮したデータ収集・活用システム構築をしています．',
                content: `
                    <p>フロントエンドからバックエンドまで，一気通貫のシステム実装を得意としています．</p>
                    <ul>
                        <li>データベース・バックエンドサーバーの設計・構築（BaaS: Firebase, IaaS: Google Cloud Platform, Amazon Web Service を利用）</li>
                        <li>ウェブアプリケーションの開発（Ruby on Rails, Vite, Nest, React, VanilaJS）</li>
                        <li>データビジュアライゼーションシステムの開発（d3.js）</li>
                    </ul>

                    <h3>ウェブアプリケーション開発</h3>
                    <ul>
                        <li>コンピューターベースドテスト（CBT）プラットフォーム「たつじんテストICT」の開発
                            <ul>
                                <li>小中学生の回答ログを分析し，認知・メタ認知の診断的評価をするためのシステム</li>
                            </ul>
                        </li>
                        <li>児童生徒が登校したクイズで大会を開く，クイズ大会アプリケーションQuickClickの開発・実装
                            <ul>
                                <li>クイズを作って学ぶ教育アプリケーションの開発．</li>
                                <li>文部科学省　平成28年度「少子化・人口減少社会に対応した活力ある学校教育推進事業」，野洲市教育委員会（滋賀県）にて実施された遠隔教育プログラムで採用された．</li>
                            </ul>
                        </li>
                        <li>早稲田大学知覚情報システム研究所　研究支援アプリケーションの開発
                            <ul>
                                <li>『オンライン会話データ自動収集アプリケーション開発』</li>
                                <li>『語学技能判定モバイルウェブインタフェース開発』</li>
                                <li>『語学技能判定システムのデータ表示・活用インタフェース開発』</li>
                                <li>『オンライン授業収録管理システムの作成』</li>
                                <li>『オンライン英会話授業分析プラットフォームのプロトタイプ』</li>
                                <li>『オンライン英会話授業分析プラットフォームの拡張機能』</li>
                                <li>『英会話能力判定システムを利用するためのユーザーインタフェース実装』</li>
                            </ul>
                        </li>
                    </ul>
                `
            },
            {
                id: 'awards',
                nav: '受賞・商標',
                title: '受賞・特許・商標',
                subtitle: 'Awards, Patents & Trademarks',
                lead: 'これまでの活動のなかで頂いた賞や特許・商標です．',
                content: `
                    <h3>受賞歴</h3>
                    <ul>
                        <li>2013年7⽉ 未来を変えるデザイン展　Hackathon for Social Change 日本財団賞受賞</li>
                        <li>2018年1⽉ Singularity University Japan Global Impact Challenge, 2018 Winner</li>
                        <li>2018年5⽉ OpenIDEO Early Childhood Innovation Prize, New Innovator, Top Idea</li>
                        <li>2018年8⽉ ズッコケ三人組40周年同窓会 ビブリオバトル 2018 ファンクラブ会長賞</li>
                    </ul>

                    <h3>特許・商標</h3>
                    <ul>
                        <li>2025年9月10日 「だいたい算」登録商標 第6966525号</li>
                    </ul>
                `
            },
            {
                id: 'contact',
                nav: '連絡先',
                title: '連絡先',
                subtitle: 'Contact',
                lead: 'お問い合わせは以下のアドレスにお願い致します．',
                // Rendered from `email` + siteContent.social by main.js
                email: 'yamazaki@tcu.ac.jp'
            }
        ],
        footer: {
            copyright: '© 2026 Tomohito Yamazaki'
        }
    },

    // English content
    en: {
        meta: {
            title: 'Tomohito Yamazaki | Research-Practitioner',
            description: "Portfolio website featuring Tomohito Yamazaki's profile, activities, and contact information"
        },
        languageSwitcher: {
            ja: '日本語',
            en: 'English',
            ai: 'AI向け'
        },
        ui: {
            menuOpen: 'Menu',
            menuClose: 'Close'
        },
        profile: {
            name: 'Tomohito Yamazaki',
            reading: '山﨑 智仁',
            affiliations: [
                'Lecturer, School of Design Engineering Preparatory Office, Tokyo City University',
                'CEO, <a href="https://hokkisha.or.jp/">Hokkisha Inc.</a>',
                'Researcher, Hillock Primary and Secondary School'
            ],
            subAffiliations: [
                'PhD Candidate, Graduate School of Media and Governance, Keio University',
                'Part-time Lecturer, Faculty of Engineering, Takushoku University',
                'Educational Coach, School of Human Sciences, Waseda University'
            ]
        },
        sections: [
            {
                id: 'news',
                nav: 'News',
                title: "What's New",
                lead: 'Stay updated with the latest activities and achievements.',
                content: `
                    <ul class="kv-list">
                        <li>
                            <time class="kv-list__key" datetime="2026-12-18">December 18, 2026</time>
                            <p class="kv-list__value">My <a href="#research">contributed article</a> "AI and Support for 'Diverse Children': Guaranteeing AI and 'Self-Making'" (in Japanese) appeared in the January 2027 issue of the education journal <em>Kyoshoku Kenshu</em> (Kyoiku Kaihatsu Kenkyujo, p. 30), in Special Feature 1, "AI, a Changing World, and the Future of Schools."</p>
                        </li>
                        <li>
                            <time class="kv-list__key" datetime="2026-12-09">December 9, 2026</time>
                            <p class="kv-list__value">Added five new <a href="#research">research outputs</a> (one international journal article, one ICQE2026 full paper with an oral presentation, and three WALS2026 Teacher Talks).</p>
                        </li>
                    </ul>
                `
            },
            {
                id: 'bio',
                nav: 'Bio',
                title: 'Biography',
                content: `
                    <ul class="kv-list">
                        <li><span class="kv-list__key">March 2011</span><span class="kv-list__value">Graduated from Faculty of Environment and Information Studies, Keio University</span></li>
                        <li><span class="kv-list__key">March 2013</span><span class="kv-list__value">Completed Master's Program (CB Program), Graduate School of Media and Governance, Keio University</span></li>
                        <li><span class="kv-list__key">April 2013 - March 2025</span><span class="kv-list__value">Senior Researcher, Keio University SFC Research Institute</span></li>
                        <li><span class="kv-list__key">April 2015 - March 2021, September 2024 - March 2025</span><span class="kv-list__value">Educational Staff, Tokyo Community School Elementary Division NPO</span></li>
                        <li><span class="kv-list__key">September 2022</span><span class="kv-list__value">Entered Doctoral Program, Graduate School of Media and Governance, Keio University</span></li>
                        <li><span class="kv-list__key">September 2023 - Present</span><span class="kv-list__value">Educational Coach, School of Human Sciences (Correspondence Course), Waseda University</span></li>
                        <li><span class="kv-list__key">September 2024 - Present</span><span class="kv-list__value">Part-time Lecturer, Faculty of Engineering, Takushoku University</span></li>
                        <li><span class="kv-list__key">April 2025 - Present</span><span class="kv-list__value">Researcher, Hillock Primary and Secondary School</span></li>
                        <li><span class="kv-list__key">April 2026 - Present</span><span class="kv-list__value">Lecturer, School of Design Engineering Preparatory Office, Tokyo City University</span></li>
                    </ul>
                `
            },
            {
                id: 'research',
                nav: 'Research',
                title: 'Research',
                lead: 'Researches human learning from both data-driven and descriptive approaches.',
                content: `
                    <p>Empirical research: Developing CBT platforms and researching cognitive processes and metacognition through educational data mining.</p>
                    <p>Hypothesis-generating research: Studying teacher-student interactions through action research, ethnography, and constructivist grounded theory in educational settings.</p>

                    <h3>Students' Cognitive Processes and Metacognition</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">Poster presentation (international conference)</span>Yamazaki, T. & Imai, M. (2024), <a href="https://drive.google.com/file/d/1pJ-7hTnyoHRn6RWoAJArGa6D7E3vypL_/view?usp=sharing">Differential Metacognitive Activation in Intuitive versus Reflective Thinking in Classroom Assessment Test</a>, Poster presented at 46th Annual Meeting of the Cognitive Science Society (CogSci 2024), Rotterdam, Netherland, Jul. 2024.</li>
                        <li><span class="pub-type">Peer-reviewed full paper, oral presentation (international conference)</span>Yamazaki, T, Imai, M (2023), <a href="https://ieeexplore.ieee.org/document/10398302/">A Cognitive and Metacognitive Diagnostic Assessment System: TATSUJIN Test ICT</a>, Paper Presented at <em>2023 IEEE International Conference on Engineering, Technology & Education (TALE)</em>, Auckland, New Zealand, 2023</li>
                    </ul>

                    <h3>Teacher-Student Interactions</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">Peer-reviewed full paper, oral presentation (international conference)</span>Yamazaki, T. (2027). <a href="https://researchmap.jp/tomohitoy/published_papers/55436512">‘mitory’: A Participatory Ethnography Platform for Capturing Teachers’ Scaffolding and Fading Strategies</a>. In: Ohsaki, A., Mochizuki, T., Eagan, B. (eds) Advances in Quantitative Ethnography. ICQE 2026. Communications in Computer and Information Science, vol 3227. Springer, Cham. <a href="https://doi.org/10.1007/978-3-032-44026-6_11">https://doi.org/10.1007/978-3-032-44026-6_11</a></li>
                        <li><span class="pub-type">Peer-reviewed article, international journal</span>Yamazaki T (2026), "<a href="https://researchmap.jp/tomohitoy/published_papers/54901815">Broadening science inquiry: a longitudinal lesson study on scaffolding Gen-taiken (living experience) in a Japanese microschool</a>". International Journal for Lesson and Learning Studies, Vol. 15 No. 4 pp. 484–500, doi: <a href="https://doi.org/10.1108/IJLLS-02-2026-0064">https://doi.org/10.1108/IJLLS-02-2026-0064</a></li>
                        <li><span class="pub-type">Teacher Talk, oral presentation (international conference)</span>Hagiwara, T., & Yamazaki, T. (2026). Transferring a Science Scaffolding Framework to Local Historical Inquiry: A Japanese Microschool Case Study. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">Teacher Talk, oral presentation (international conference)</span>Yamada, N., & Yamazaki, T. (2026). "Low Floor, High Ceiling" in Early Primary Writing Lessons: A Case Study on UDL Support Options. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">Teacher Talk, oral presentation (international conference)</span>Gokita, Y., & Yamazaki, T. (2026). Overcoming the "Language Wall" for Invisible Organ Systems: A Case Study of Visualization and Simulation Experiments. Teacher Talk presented at the World Association of Lesson Studies (WALS) 2026, Online, November 4, 2026.</li>
                        <li><span class="pub-type">Peer-reviewed full paper, oral presentation (international conference)</span>Yamazaki, T (2024), Opening the Door to Science: Designing Activities and Scaffolding Questions for Inquiry-Based Science Learning in Primary Micro-Schools, Paper Accepted for Oral Presentation at World Association of Lesson and Learning Studies 2025 (WALS2025), Hiroshima, Japan, Nov. 2025</li>
                        <li>Iba T, Ichikawa C, Sakamoto M, Yamazaki T (2011), Pedagogical Patterns for Creative Learning, Paper Presented at 18th Conference on Pattern Language of Programs, Portland(OR, US), Oct., 2011</li>
                    </ul>

                    <h3>Contributed Articles</h3>
                    <ul class="pub-list">
                        <li><span class="pub-type">Contributed article, education magazine</span>Yamazaki, T. (2026). "AI and Support for 'Diverse Children': Guaranteeing AI and 'Self-Making'" (in Japanese). <em>Kyoshoku Kenshu</em>, January 2027 issue (Special Feature 1: "AI, a Changing World, and the Future of Schools"), p. 30. Kyoiku Kaihatsu Kenkyujo.</li>
                    </ul>

                    <h3>Miscellaneous</h3>
                    <ul class="pub-list">
                        <li>Onozuka R, Yamazaki T, Kokuryo J (2016), Redefiners of Discipline Borders: A Bayesian Detection Method for Conceptual Changes in Scientific Knowledge, Poster Presented at The 2016 International Conference on Information Systems (ICIS 2016), Dublin(Ireland), Dec., 2016</li>
                        <li>Sugimoto N, Kawai N, Yoshiyama T, Yamamoto Y, Yamazaki T, Shirai C, Fujimoto Y (2015), PSS38. A Retrospective Cohort Study to investigate actual treatment for Glaucoma using a Japanese Healthcare Database, Value in Health , Volume 18 , Issue 3 , A185</li>
                        <li>Asami Y, Kuribayashi K, Hoshino Y, Yamamoto Y, Nagayasu S, Yamazaki T, Fujimoto Y (2015), PMH5. A Retrospective Cohort study using claims database to investigate the actual situation in treatment of Panic Disorder in Japan, Value in Health , Volume 18 , Issue 3 , A115</li>
                        <li>Kawabata I, Ii Y, Yamamoto Y, Yamazaki T, Fujimoto Y (2015) PSY11. The actual clinical use of Antifungal Drugs in Patients who received Hematopoietic Stem Cell Transplantation in Japan: a retrospective database study, Value in Health , Volume 18 , Issue 3 , A293</li>
                    </ul>

                    <h3>Invited Talks</h3>
                    <ul class="pub-list">
                        <li>November 30, 2019: "Generating Creative Learning with QuickClick" -How to generate the creative learning from experiential learning to apply the information technology into classroom, in Japanese "QuickClickで生まれる探究する学び", Invited Talk Presented at “未来の教室 in 明日の教室”, supported by Ministry of Economy, Trade and Industry, Kyoto, November 30, 2019.</li>
                        <li>October 14, 2022: "So You Think You Can't Innovate? Think Again: bridge learning 'Connecting Teachers by Building Community of Learner-Centered Practice'," at Labuan Matriculation College, Malaysia</li>
                    </ul>
                `
            },
            {
                id: 'teaching',
                nav: 'Teaching',
                title: 'Teaching',
                lead: 'Teaches STEAM to students from elementary to university students.',
                content: `
                    <h3>Takushoku University, Faculty of Engineering</h3>
                    <ul>
                        <li>Second Semester 2024
                            <ul>
                                <li>Open Source Software (On-demand)</li>
                            </ul>
                        </li>
                        <li>Second Semester 2025
                            <ul>
                                <li>Open Source Software (On-demand)</li>
                                <li>Communication Skills for Information Science (Face-to-face)</li>
                            </ul>
                        </li>
                        <li>First Semester 2026
                            <ul>
                                <li>Communication Skills for Information Science (Face-to-face)</li>
                            </ul>
                        </li>
                        <li>Second Semester 2026
                            <ul>
                                <li>Open Source Software (On-demand)</li>
                            </ul>
                        </li>
                    </ul>

                    <h3>Hillock Secondary School</h3>
                    <ul>
                        <li>Academic Year 2025
                            <ul>
                                <li>STEAM III</li>
                            </ul>
                        </li>
                        <li>Academic Year 2026
                            <ul>
                                <li>STEAM III, IV</li>
                            </ul>
                        </li>
                    </ul>
                `
            },
            {
                id: 'advisory',
                nav: 'Advisory',
                title: 'School Advisory',
                lead: 'Provides inquiry-based learning and digitalization training and support.',
                content: `
                    <p>I provide training to introduce methodology for planning, implementing, and evaluating inquiry-based learning and project-based learning in school settings.</p>
                    <p>Furthermore, beyond just training, I help build plans together with teachers, provide support and feedback during the implementation period, and assist with reflection to understand current status and identify issues, helping to foster a culture of inquiry-based learning.</p>

                    <h3>School Advisory</h3>
                    <ul>
                        <li>March 2023 - Present: Advisor for project-based learning and personal projects implemented at SORAI SCHOOL and Kids Dome Sorai After-school Program @SHONAI Corporation</li>
                        <li>July 2023 - Present: Advisor for inquiry-based thematic learning @Hillock Primary and Secondary School</li>
                        <li>June 2024: External evaluator for innovation projects by technical college students and instructors @Labuan Matriculation College</li>
                        <li>April 2025: External evaluator for innovation projects by technical college students and instructors @Labuan Matriculation College</li>
                    </ul>

                    <h3>Training for Schools and Teachers</h3>
                    <ul>
                        <li><a href="https://tokyocs.org/5322">June 16 and 30, 2019</a>: Workshop for teachers on computational thinking "Programming is Language." @Tokyo Community School</li>
                        <li><a href="https://tokyocs.org/7293">February 16, 2020</a>, <a href="https://tokyocs.org/7595">June 13, 2020</a>, <a href="https://tokyocs.org/11169">February 25, 2023</a>, <a href="https://tokyocs.org/11796">June 17, 2023</a>: Workshop for adults to learn how to support challenges "Encouragement of Challenge Learning" @Tokyo Community School</li>
                        <li>September 2020 - January 2023: bridge learning: A training series and online community for school teachers to (1) deepen understanding of students and (2) design project-based learning with the learner-centered approach</li>
                        <li>July 28, 2021: Project-based learning training @Wako Private Junior High School</li>
                        <li>September 8, 2023: Super Science High School (SSH) scientific inquiry class science education and statistics education training @Kanagawa Prefectural Hiratsuka Konan High School</li>
                        <li>August 9, 2024, March 26, May 14, August 1, and December 26, 2025, April 14, 2026: Inquiry-based learning training @Public Alternative School</li>
                        <li>August 30, September 17, October 7, October 14, November 7, and November 15, 2025, March 5, 2026: PBL Advisory @Fukuyama Akenohoshi Girls' Junior and Senior High School</li>
                    </ul>

                    <h3>Workshops for the General Public and Children</h3>
                    <ul>
                        <li>March 16, 2017: "My Park Programming Park with Minecraft and Codemonkey" @CEPiC/Tressa Yokohama</li>
                        <li>May 5-6, 2017: "Programming as 'Language'" @Shirokane-dai Computer School</li>
                        <li>December 9, 2017: "Quick Course on Creating Homepages Using Free Apps" @Shirokane-dai Computer School</li>
                        <li>April 22 and May 11, 2022: Training for teachers and improv workshop for students @Mita International School</li>
                    </ul>
                `
            },
            {
                id: 'consulting',
                nav: 'Business Support',
                title: 'Business Support',
                lead: 'I help companies and organizations identify business challenges and explore solutions through data analysis and user research.',
                content: `

                    <ul>
                        <li>End-to-end research and analysis support, from survey design to statistical analysis and reporting</li>
                        <li>Statistical analysis to evaluate effects and build predictive models, including generalized linear models and Bayesian modeling with glm and Stan</li>
                        <li>Data mining using computer science, natural language processing, and machine learning methods</li>
                        <li>UX design using interview surveys, qualitative research, and cultural anthropological methods</li>
                    </ul>

                    <h3>Data Analysis Projects</h3>
                    <ul>
                        <li>Medical startup - Joint research with pharmaceutical companies (data mining of receipt data)</li>
                        <li>Prep school - Marketing survey for high school teachers (survey design, statistical analysis, qualitative analysis)</li>
                        <li>Prep school - University data utilization advisory services (survey design and data utilization support)</li>
                        <li>Telecommunications company - Customer satisfaction survey (customer categorization using cluster analysis)</li>
                        <li>Special corporation - Market research and business strategy (sales forecasting using point estimation)</li>
                        <li>Finance - Customer feedback analysis (anomaly detection using text mining methods)</li>
                        <li>Food industry - Consumer behavior survey and analysis (survey design, statistical analysis)</li>
                        <li>Trading company startup lab - User survey and analysis (survey design, statistical analysis)</li>
                    </ul>

                    <h3>User Research & UX Design Projects</h3>
                    <ul>
                        <li>Equmenopolis Inc. - UX design for admin panel development</li>
                        <li>Concent Inc. - Advisory and qualitative research support for marketing surveys</li>
                    </ul>
                `
            },
            {
                id: 'software',
                nav: 'Software',
                title: 'Software Development',
                lead: 'Develops data-driven systems for user experience.',
                content: `
                    <p>Specializes in implementing end-to-end systems from frontend to backend.</p>
                    <ul>
                        <li>Design and construction of databases and backend servers (using BaaS: Firebase, IaaS: Google Cloud Platform, Amazon Web Service)</li>
                        <li>Web application development (Ruby on Rails, Vite, Nest, React, VanillaJS)</li>
                        <li>Data visualization system development (d3.js)</li>
                    </ul>

                    <h3>Web Application Development</h3>
                    <ul>
                        <li>Development of Computer-Based Test (CBT) platform "TATSUJIN Test ICT"
                            <ul>
                                <li>A system for analyzing response logs from elementary and junior high school students to perform diagnostic assessment of cognition and metacognition</li>
                            </ul>
                        </li>
                        <li>Development and implementation of QuickClick, a real-time quiz application for holding competitions with submitted quizzes
                            <ul>
                                <li>Development of an educational application for learning by creating quizzes</li>
                                <li>Adopted in the distance education program implemented by the Yasu City Board of Education (Shiga Prefecture) under the Ministry of Education, Culture, Sports, Science and Technology's FY2016 "Project to Promote Vibrant School Education in Response to Declining Birthrate and Population"</li>
                            </ul>
                        </li>
                        <li>Development of research support applications for Waseda University Perceptual Information Systems Laboratory
                            <ul>
                                <li>"Online Conversation Data Automatic Collection Application Development"</li>
                                <li>"Language Skills Assessment Mobile Web Interface Development"</li>
                                <li>"Data Display and Utilization Interface Development for Language Skills Assessment System"</li>
                                <li>"Creation of Online Class Recording Management System"</li>
                                <li>"Prototype of Online English Conversation Class Analysis Platform"</li>
                                <li>"Extended Functions for Online English Conversation Class Analysis Platform"</li>
                                <li>"User Interface Implementation for Using the English Conversation Ability Assessment System"</li>
                            </ul>
                        </li>
                    </ul>
                `
            },
            {
                id: 'awards',
                nav: 'Awards',
                title: 'Awards, Patents & Trademarks',
                lead: 'Awards, patents, and trademarks received through various activities.',
                content: `
                    <h3>Awards</h3>
                    <ul>
                        <li>July 2013: Japan Foundation Award at "Design Exhibition to Change the Future: Hackathon for Social Change"</li>
                        <li>January 2018: Singularity University Japan Global Impact Challenge, 2018 Winner</li>
                        <li>May 2018: OpenIDEO Early Childhood Innovation Prize, New Innovator, Top Idea</li>
                        <li>August 2018: Fan Club President's Award at "Zukoke Trio 40th Anniversary Reunion Bibliobattle 2018"</li>
                    </ul>

                    <h3>Patent & Trademark</h3>
                    <ul>
                        <li>September 10, 2025: Registered Trademark for "Daitaisan" (だいたい算), Registration No. 6966525</li>
                    </ul>
                `
            },
            {
                id: 'contact',
                nav: 'Contact',
                title: 'Contact',
                lead: 'Please contact me at the address below.',
                // Rendered from `email` + siteContent.social by main.js
                email: 'yamazaki@tcu.ac.jp'
            }
        ],
        footer: {
            copyright: '© 2026 Tomohito Yamazaki'
        }
    },

    // Social links (shared by both languages, shown in the contact section)
    social: [
        { label: 'Researchmap', icon: 'fas fa-book-open', href: 'https://researchmap.jp/tomohitoy', text: 'researchmap.jp/tomohitoy' },
        { label: 'ORCID', icon: 'fab fa-orcid', href: 'https://orcid.org/0000-0001-8465-3516', text: '0000-0001-8465-3516' },
        { label: 'GitHub', icon: 'fab fa-github', href: 'https://github.com/tomohitoy', text: 'github.com/tomohitoy' }
    ]
};
