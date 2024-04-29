// Auto Generated

var _AvatarDataConfig_ = {
    "Alhatham": {
        "BallList": [
            {
                "When": "Projection Attack hits monster",
                "DropArray": [
                    {
                        "Num": 1,
                        "Chance": 1
                    }
                ]
            },
            {
                "When": "CD",
                "CD": 1.5
            }
        ],
        "EndureList": [
            {
                "Skill": "During Elemental Skill",
                "Endure": 0.6
            },
            {
                "Skill": "During E Blink",
                "Endure": 0.0
            }
        ],
        "WindZoneList": [
            {
                "Skill": "Elemental Burst Casting Push",
                "Target": "Monsters and the Grass, weight ≤ 250",
                "Duration": 0,
                "Radius": 3.0,
                "Inner": 0.0,
                "Strength": -3.0,
                "Attenuation": 2.0,
                "Reverse": false
            }
        ],
        "OtherDataList": []
    }
}

var _AvatarSkillPConfig_ = {
    "Alhatham": {
        "Ver": {
            "L": {
                "BattleSkills": [
                    {
                        "Name": "通常攻撃 · リトロダクション",
                        "Desc": "<color style='color:#FFD780;'>通常攻撃</color><br>剣による最大5段の連続攻撃を行う。<br><br><color style='color:#FFD780;'>重撃</color><br>一定のスタミナを消費し、前方に斬撃を2回放つ。<br><br><color style='color:#FFD780;'>落下攻撃</color><br>空中から落下し地面に衝撃を与える。経路上の敵を攻撃し、落下時に範囲ダメージを与える。",
                        "Num": 1,
                        "Lock": 5.0,
                        "Icon": "Skill_A_01",
                        "ParamDesc": [
                            {
                                "Desc": "1段ダメージ",
                                "ParamLevelList": [
                                    "49.526%",
                                    "53.557%",
                                    "57.588%",
                                    "63.347%",
                                    "67.378%",
                                    "71.985%",
                                    "78.32%",
                                    "84.654%",
                                    "90.989%",
                                    "97.9%",
                                    "104.81%",
                                    "111.721%",
                                    "118.631%",
                                    "125.542%",
                                    "132.452%"
                                ]
                            },
                            {
                                "Desc": "2段ダメージ",
                                "ParamLevelList": [
                                    "50.749%",
                                    "54.88%",
                                    "59.011%",
                                    "64.912%",
                                    "69.043%",
                                    "73.764%",
                                    "80.255%",
                                    "86.746%",
                                    "93.237%",
                                    "100.319%",
                                    "107.4%",
                                    "114.481%",
                                    "121.563%",
                                    "128.644%",
                                    "135.725%"
                                ]
                            },
                            {
                                "Desc": "3段ダメージ",
                                "ParamLevelList": [
                                    "34.179%+34.179%",
                                    "36.961%+36.961%",
                                    "39.742%+39.742%",
                                    "43.717%+43.717%",
                                    "46.499%+46.499%",
                                    "49.678%+49.678%",
                                    "54.05%+54.05%",
                                    "58.421%+58.421%",
                                    "62.793%+62.793%",
                                    "67.562%+67.562%",
                                    "72.331%+72.331%",
                                    "77.1%+77.1%",
                                    "81.87%+81.87%",
                                    "86.639%+86.639%",
                                    "91.408%+91.408%"
                                ]
                            },
                            {
                                "Desc": "4段ダメージ",
                                "ParamLevelList": [
                                    "66.768%",
                                    "72.202%",
                                    "77.637%",
                                    "85.401%",
                                    "90.835%",
                                    "97.046%",
                                    "105.586%",
                                    "114.126%",
                                    "122.667%",
                                    "131.983%",
                                    "141.299%",
                                    "150.616%",
                                    "159.932%",
                                    "169.249%",
                                    "178.565%"
                                ]
                            },
                            {
                                "Desc": "5段ダメージ",
                                "ParamLevelList": [
                                    "83.851%",
                                    "90.676%",
                                    "97.501%",
                                    "107.251%",
                                    "114.076%",
                                    "121.876%",
                                    "132.601%",
                                    "143.326%",
                                    "154.052%",
                                    "165.752%",
                                    "177.452%",
                                    "189.152%",
                                    "200.852%",
                                    "212.552%",
                                    "224.252%"
                                ]
                            },
                            {
                                "Desc": "重撃ダメージ",
                                "ParamLevelList": [
                                    "55.255%+55.255%",
                                    "59.752%+59.752%",
                                    "64.25%+64.25%",
                                    "70.675%+70.675%",
                                    "75.173%+75.173%",
                                    "80.313%+80.313%",
                                    "87.38%+87.38%",
                                    "94.447%+94.447%",
                                    "101.515%+101.515%",
                                    "109.225%+109.225%",
                                    "116.935%+116.935%",
                                    "124.645%+124.645%",
                                    "132.355%+132.355%",
                                    "140.065%+140.065%",
                                    "147.775%+147.775%"
                                ]
                            },
                            {
                                "Desc": "重撃スタミナ消費",
                                "ParamLevelList": [
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0",
                                    "20.0"
                                ]
                            },
                            {
                                "Desc": "落下期間のダメージ",
                                "ParamLevelList": [
                                    "63.932%",
                                    "69.136%",
                                    "74.34%",
                                    "81.774%",
                                    "86.978%",
                                    "92.925%",
                                    "101.102%",
                                    "109.28%",
                                    "117.457%",
                                    "126.378%",
                                    "135.299%",
                                    "144.22%",
                                    "153.14%",
                                    "162.061%",
                                    "170.982%"
                                ]
                            },
                            {
                                "Desc": "低空/高空落下攻撃ダメージ",
                                "ParamLevelList": [
                                    "127.838%/159.676%",
                                    "138.243%/172.673%",
                                    "148.649%/185.67%",
                                    "163.513%/204.237%",
                                    "173.919%/217.234%",
                                    "185.811%/232.087%",
                                    "202.162%/252.511%",
                                    "218.513%/272.935%",
                                    "234.865%/293.359%",
                                    "252.702%/315.639%",
                                    "270.54%/337.919%",
                                    "288.378%/360.2%",
                                    "306.216%/382.48%",
                                    "324.054%/404.761%",
                                    "341.892%/427.041%"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "共相 · イデア模写",
                        "Desc": "素早く突進し、終了時に周囲の敵に<color style='color:#99FF88;'>草元素ダメージ</color>を与え、「琢光鏡」を凝集する。<br>長押しによって攻撃方法が変わる。<br><br><color style='color:#FFD780;'>長押し</color><br>照準モードに入り、突進する方向を調整する。<br><br><color style='color:#FFD780;'>琢光鏡</color><br>発動時、アルハイゼンは琢光鏡を1枚生成する。この時、琢光鏡を所持していない場合、追加でもう1枚生成される。琢光鏡は下記の効果を持つ。<br> · 琢光鏡を所持している時、アルハイゼンの通常攻撃、重撃、落下攻撃ダメージは、元素付与によって他の元素に変化しない<color style='color:#99FF88;'>草元素ダメージ</color>へと変わる。<br> · 上記の攻撃が敵に命中すると、琢光鏡は光幕攻撃を行い、琢光鏡の数を基に<color style='color:#99FF88;'>草元素範囲ダメージ</color>を与える。<br> · 琢光鏡は最大同時に3枚まで所持可能。<br> · 琢光鏡は時間の経過と共に1枚ずつ消えていき、アルハイゼンが退場する時にクリアされる。<br><br><i>「真理は元より不確実性の中に存在し、いかに偉大な学者であっても誤謬を免れることはできない。」</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_S_Alhatham_01",
                        "ParamDesc": [
                            {
                                "Desc": "突進攻撃のダメージ",
                                "ParamLevelList": [
                                    "193.6%攻撃力+154.88%元素熟知",
                                    "208.12%攻撃力+166.496%元素熟知",
                                    "222.64%攻撃力+178.112%元素熟知",
                                    "242.0%攻撃力+193.6%元素熟知",
                                    "256.52%攻撃力+205.216%元素熟知",
                                    "271.04%攻撃力+216.832%元素熟知",
                                    "290.4%攻撃力+232.32%元素熟知",
                                    "309.76%攻撃力+247.808%元素熟知",
                                    "329.12%攻撃力+263.296%元素熟知",
                                    "348.48%攻撃力+278.784%元素熟知",
                                    "367.84%攻撃力+294.272%元素熟知",
                                    "387.2%攻撃力+309.76%元素熟知",
                                    "411.4%攻撃力+329.12%元素熟知",
                                    "435.6%攻撃力+348.48%元素熟知",
                                    "459.8%攻撃力+367.84%元素熟知"
                                ]
                            },
                            {
                                "Desc": "光幕攻撃の間隔",
                                "ParamLevelList": [
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒",
                                    "1.6秒"
                                ]
                            },
                            {
                                "Desc": "1枚光幕攻撃のダメージ",
                                "ParamLevelList": [
                                    "67.2%攻撃力+134.4%元素熟知",
                                    "72.24%攻撃力+144.48%元素熟知",
                                    "77.28%攻撃力+154.56%元素熟知",
                                    "84.0%攻撃力+168.0%元素熟知",
                                    "89.04%攻撃力+178.08%元素熟知",
                                    "94.08%攻撃力+188.16%元素熟知",
                                    "100.8%攻撃力+201.6%元素熟知",
                                    "107.52%攻撃力+215.04%元素熟知",
                                    "114.24%攻撃力+228.48%元素熟知",
                                    "120.96%攻撃力+241.92%元素熟知",
                                    "127.68%攻撃力+255.36%元素熟知",
                                    "134.4%攻撃力+268.8%元素熟知",
                                    "142.8%攻撃力+285.6%元素熟知",
                                    "151.2%攻撃力+302.4%元素熟知",
                                    "159.6%攻撃力+319.2%元素熟知"
                                ]
                            },
                            {
                                "Desc": "2枚光幕攻撃のダメージ",
                                "ParamLevelList": [
                                    "（67.2%攻撃力+134.4%元素熟知）×2",
                                    "（72.24%攻撃力+144.48%元素熟知）×2",
                                    "（77.28%攻撃力+154.56%元素熟知）×2",
                                    "（84.0%攻撃力+168.0%元素熟知）×2",
                                    "（89.04%攻撃力+178.08%元素熟知）×2",
                                    "（94.08%攻撃力+188.16%元素熟知）×2",
                                    "（100.8%攻撃力+201.6%元素熟知）×2",
                                    "（107.52%攻撃力+215.04%元素熟知）×2",
                                    "（114.24%攻撃力+228.48%元素熟知）×2",
                                    "（120.96%攻撃力+241.92%元素熟知）×2",
                                    "（127.68%攻撃力+255.36%元素熟知）×2",
                                    "（134.4%攻撃力+268.8%元素熟知）×2",
                                    "（142.8%攻撃力+285.6%元素熟知）×2",
                                    "（151.2%攻撃力+302.4%元素熟知）×2",
                                    "（159.6%攻撃力+319.2%元素熟知）×2"
                                ]
                            },
                            {
                                "Desc": "3枚光幕攻撃のダメージ",
                                "ParamLevelList": [
                                    "（67.2%攻撃力+134.4%元素熟知）×3",
                                    "（72.24%攻撃力+144.48%元素熟知）×3",
                                    "（77.28%攻撃力+154.56%元素熟知）×3",
                                    "（84.0%攻撃力+168.0%元素熟知）×3",
                                    "（89.04%攻撃力+178.08%元素熟知）×3",
                                    "（94.08%攻撃力+188.16%元素熟知）×3",
                                    "（100.8%攻撃力+201.6%元素熟知）×3",
                                    "（107.52%攻撃力+215.04%元素熟知）×3",
                                    "（114.24%攻撃力+228.48%元素熟知）×3",
                                    "（120.96%攻撃力+241.92%元素熟知）×3",
                                    "（127.68%攻撃力+255.36%元素熟知）×3",
                                    "（134.4%攻撃力+268.8%元素熟知）×3",
                                    "（142.8%攻撃力+285.6%元素熟知）×3",
                                    "（151.2%攻撃力+302.4%元素熟知）×3",
                                    "（159.6%攻撃力+319.2%元素熟知）×3"
                                ]
                            },
                            {
                                "Desc": "琢光鏡の消失間隔",
                                "ParamLevelList": [
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒",
                                    "4.0秒"
                                ]
                            },
                            {
                                "Desc": "クールタイム",
                                "ParamLevelList": [
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "殊境 · 顕象結縛",
                        "Desc": "特殊縛境を創造し、<color style='color:#99FF88;'>草元素範囲ダメージ</color>を複数回与える。<br>発動時、琢光鏡を所持している場合、すべての琢光鏡を消費して与えるダメージ回数を増やす。<br>発動完了から2秒後、発動時に琢光鏡が0/1/2/3枚消費された場合、アルハイゼンに3/2/1/0枚の琢光鏡を生成する。<br><br><i>「学者の目的が知恵の追求であるのならば、自らが読む一つ一つの文字を敵に回さなければならない。そうすることで、偏見を取り払うことができるだろう。」</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Alhatham_01",
                        "ParamDesc": [
                            {
                                "Desc": "1回のダメージ",
                                "ParamLevelList": [
                                    "121.6%攻撃力+97.28%元素熟知",
                                    "130.72%攻撃力+104.576%元素熟知",
                                    "139.84%攻撃力+111.872%元素熟知",
                                    "152.0%攻撃力+121.6%元素熟知",
                                    "161.12%攻撃力+128.896%元素熟知",
                                    "170.24%攻撃力+136.192%元素熟知",
                                    "182.4%攻撃力+145.92%元素熟知",
                                    "194.56%攻撃力+155.648%元素熟知",
                                    "206.72%攻撃力+165.376%元素熟知",
                                    "218.88%攻撃力+175.104%元素熟知",
                                    "231.04%攻撃力+184.832%元素熟知",
                                    "243.2%攻撃力+194.56%元素熟知",
                                    "258.4%攻撃力+206.72%元素熟知",
                                    "273.6%攻撃力+218.88%元素熟知",
                                    "288.8%攻撃力+231.04%元素熟知"
                                ]
                            },
                            {
                                "Desc": "基本の攻撃回数",
                                "ParamLevelList": [
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回",
                                    "4.0回"
                                ]
                            },
                            {
                                "Desc": "1枚の攻撃回数",
                                "ParamLevelList": [
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回",
                                    "6.0回"
                                ]
                            },
                            {
                                "Desc": "2枚の攻撃回数",
                                "ParamLevelList": [
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回",
                                    "8.0回"
                                ]
                            },
                            {
                                "Desc": "3枚の攻撃回数",
                                "ParamLevelList": [
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回",
                                    "10.0回"
                                ]
                            },
                            {
                                "Desc": "クールタイム",
                                "ParamLevelList": [
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒",
                                    "18.0秒"
                                ]
                            },
                            {
                                "Desc": "元素エネルギー",
                                "ParamLevelList": [
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0",
                                    "70.0"
                                ]
                            }
                        ]
                    }
                ],
                "PassiveSkills": [
                    {
                        "Name": "四因是正",
                        "Desc": "アルハイゼンの重撃または落下攻撃が敵に命中すると、琢光鏡が1枚生成される。この効果は12秒毎に1回のみ発動可能。",
                        "Icon": "UI_Talent_S_Alhatham_05"
                    },
                    {
                        "Name": "謎林説破",
                        "Desc": "アルハイゼンの元素熟知の数値が1につき、光幕のダメージおよび<color style='color:#FFD780;'>殊境 · 顕象結縛</color>によるダメージ+0.1%。<br>この方法でアップできる光幕のダメージおよび殊境 · 顕象結縛によるダメージは100%までとなる。",
                        "Icon": "UI_Talent_S_Alhatham_06"
                    },
                    {
                        "Name": "超越還元律",
                        "Desc": "武器突破素材を合成する時、10%の確率でアイテムを2倍獲得する。",
                        "Icon": "UI_Talent_S_Alhatham_07"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "イントゥイション",
                        "Desc": "光幕攻撃が敵に命中すると、<color style='color:#FFD780;'>共相 · イデア模写</color>のクールタイム-1.2秒。この効果は1秒毎に1回のみ発動可能。",
                        "Icon": "UI_Talent_S_Alhatham_02"
                    },
                    {
                        "Level": 2,
                        "Name": "ディベート",
                        "Desc": "アルハイゼンが琢光鏡を生成する時、生成された琢光鏡の数が1につき、自身の元素熟知+50、継続時間8秒。層ごとに継続時間のカウントは独立しており、最大4層まで。琢光鏡の数が上限に達している場合にも効果を発動できる。",
                        "Icon": "UI_Talent_S_Alhatham_01"
                    },
                    {
                        "Level": 3,
                        "Name": "ネゲーション",
                        "Desc": "<color style='color:#FFD780;'>共相 · イデア模写</color>のスキルLv.+3。<br>最大Lv.15まで。",
                        "Icon": "UI_Talent_U_Alhatham_01"
                    },
                    {
                        "Level": 4,
                        "Name": "エルシデーション",
                        "Desc": "<color style='color:#FFD780;'>殊境 · 顕象結縛</color>を発動時、このスキルによって消費 · 生成された琢光鏡の数に応じて、以下の効果を発動する。<br> · 琢光鏡を1枚消費する毎に、周囲にいるチーム内の他キャラクターの元素熟知+30、継続時間15秒。<br> · 琢光鏡を1枚生成する毎に、アルハイゼンの<color style='color:#99FF88;'>草元素ダメージ</color>+10%、継続時間15秒。<br><br>継続時間中、殊境 · 顕象結縛を再発動すると、既存の上記効果が先にクリアされる。",
                        "Icon": "UI_Talent_S_Alhatham_03"
                    },
                    {
                        "Level": 5,
                        "Name": "サギャシティ",
                        "Desc": "<color style='color:#FFD780;'>殊境 · 顕象結縛</color>のスキルLv.+3。<br>最大Lv.15まで。",
                        "Icon": "UI_Talent_U_Alhatham_02"
                    },
                    {
                        "Level": 6,
                        "Name": "ストラクタレーション",
                        "Desc": "アルハイゼンは下記効果を獲得する。<br> · <color style='color:#FFD780;'>殊境 · 顕象結縛</color>発動完了から2秒後、消費した琢光鏡の数に関係なく、3枚の琢光鏡を生成する。<br> · アルハイゼンが琢光鏡を生成する時、琢光鏡の数がすでに上限に達している場合、アルハイゼンの会心率+10%、会心ダメージ+70%、継続時間6秒。<br>この効果が継続時間内に再び発動されると、残りの継続時間+6秒。",
                        "Icon": "UI_Talent_S_Alhatham_04"
                    }
                ]
            }
        }
    }
}

var _AvatarAttackConfig_ = {
    "Alhatham": {
        "AttackList": [
            {
                "Skill": "Normal ATK 1 - Dendro",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        2.2,
                        180.0
                    ]
                },
                "AtkTag": "Normal ATK 1",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 58.5,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 2 - Dendro",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        2.5,
                        2.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 2",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 59.5,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Spear",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 3-1 - Dendro",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        3.0,
                        2.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 3",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 39.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 3-2 - Dendro",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        3.0,
                        2.0,
                        3.5
                    ]
                },
                "AtkTag": "Normal ATK 3",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 39.0,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 4 - Dendro",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        4.5,
                        3.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 4",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 77.0,
                "ForceType": 2,
                "Force": [
                    800.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 5 - Dendro",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        2.5
                    ]
                },
                "AtkTag": "Normal ATK 5",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 101.0,
                "ForceType": 3,
                "Force": [
                    480.0,
                    600.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Charged ATK 1 - Dendro",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        1.5
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2s / ∞ hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 60.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Charged ATK 2 - Dendro",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        1.5
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2s / ∞ hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 60.0,
                "ForceType": 3,
                "Force": [
                    655.0,
                    800.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Elem Skill - Blink",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        2.25
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 100.0,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.04,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Default",
                "AttackType": "Melee"
            },
            {
                "Skill": "Projection Attack · Level 1",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        3.0,
                        7.0,
                        2.2
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "E Group",
                "AttGrp": "12s / 2 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 50.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Range"
            },
            {
                "Skill": "Projection Attack · Level 2",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        5.5,
                        2.2,
                        180.0
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "E Group",
                "AttGrp": "12s / 2 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 50.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Range"
            },
            {
                "Skill": "Projection Attack · Level 3",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        4.0,
                        3.0
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "E Group",
                "AttGrp": "12s / 2 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 50.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Spear",
                "AttackType": "Range"
            },
            {
                "Skill": "Elem Burst",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        6.8,
                        8.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 35.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Default",
                "AttackType": "Range"
            },
            {
                "Skill": "Elem Burst - Last Hit",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        6.8,
                        8.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 35.0,
                "ForceType": 3,
                "Force": [
                    0.0,
                    800.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Default",
                "AttackType": "Range"
            },
            {
                "Skill": "Normal ATK 1",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        2.2,
                        180.0
                    ]
                },
                "AtkTag": "Normal ATK 1",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 58.5,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 2",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        2.5,
                        2.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 2",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 59.5,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Spear",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 3",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        3.0,
                        2.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 3-1",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 39.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 3-2",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        3.0,
                        2.0,
                        3.5
                    ]
                },
                "AtkTag": "Normal ATK 3",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 39.0,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 4",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        4.5,
                        3.0,
                        2.0
                    ]
                },
                "AtkTag": "Normal ATK 4",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 77.0,
                "ForceType": 2,
                "Force": [
                    800.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 5",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        2.5
                    ]
                },
                "AtkTag": "Normal ATK 5",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 101.0,
                "ForceType": 3,
                "Force": [
                    480.0,
                    600.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.02,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Charged ATK 1",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        1.5
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2s / ∞ hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 60.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Charged ATK 2",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.5,
                        1.5
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2s / ∞ hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 60.0,
                "ForceType": 3,
                "Force": [
                    655.0,
                    800.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Plunging",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Phys",
                "GU": 0.0,
                "Poise": 25.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Low Plunge",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Grass",
                "GU": 0.0,
                "Poise": 25.0,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "High Plunge",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        3.0,
                        2.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 100.0,
                "ForceType": 2,
                "Force": [
                    800.0,
                    0.0
                ],
                "Blunt": true,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Blunt",
                "AttackType": "Melee"
            },
            {
                "Skill": "Plunge ATK",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        5.0,
                        2.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 150.0,
                "ForceType": 3,
                "Force": [
                    0.0,
                    800.0
                ],
                "Blunt": true,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": true,
                "StrikeType": "Blunt",
                "AttackType": "Melee"
            },
            {
                "Skill": "Plunge ATK",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        3.0,
                        2.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 100.0,
                "ForceType": 2,
                "Force": [
                    800.0,
                    0.0
                ],
                "Blunt": true,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Blunt",
                "AttackType": "Melee"
            },
            {
                "Skill": "Plunge ATK",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        5.0,
                        2.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Grass",
                "GU": 1.0,
                "Poise": 150.0,
                "ForceType": 3,
                "Force": [
                    0.0,
                    800.0
                ],
                "Blunt": true,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Blunt",
                "AttackType": "Melee"
            }
        ]
    }
}