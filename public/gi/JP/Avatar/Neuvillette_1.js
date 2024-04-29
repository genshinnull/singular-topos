// Auto Generated

var _AvatarDataConfig_ = {
    "Neuvillette": {
        "BallList": [
            {
                "When": "E hits monster (Except Spiritbreath Thorn)",
                "DropArray": [
                    {
                        "Num": 4,
                        "Chance": 1
                    }
                ]
            },
            {
                "When": "CD",
                "CD": 0.3
            }
        ],
        "EndureList": [
            {
                "Skill": "During Elemental Skill",
                "Endure": 0.6
            },
            {
                "Skill": "C0 Power CA Charging and Release ",
                "Endure": 0.5
            },
            {
                "Skill": "C1 Power CA Charging and Release ",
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
        "OtherDataList": [
            "Power CA: Neuvillette can move on water while charging and unleashing.",
            "Power CA: DMG interval is 0.4s, lasts for 3s. / The entire Charge applies element 3 times.",
            "Q DMG interval: First 0.4s, then 0.8s. / The entire Q only applies element once."
        ]
    }
}

var _AvatarSkillPConfig_ = {
    "Neuvillette": {
        "Ver": {
            "L": {
                "BattleSkills": [
                    {
                        "Name": "通常攻撃 · 清きこと水の如し",
                        "Desc": "<color style='color:#FFD780;'>通常攻撃</color><br>杖を軽く振り、波を駆使して最大3段の攻撃を行い、<color style='color:#80C0FF;'>水元素ダメージ</color>を与える。<br><br><color style='color:#FFD780;'>集力 · 心証開示</color><br>重撃では集力を行い、その間ヌヴィレットは水の力を集め、徐々に審理のエンブレムを構成する。この状態の時、ヌヴィレットは移動と向きの調整ができ、一定範囲内の源水の雫を吸収する。<br>源水の雫を1個吸収するたびに、エンブレム構成の速度を早め、ヌヴィレットのHPを回復させる。<br>集力を中断した時、エンブレムが未完成の場合、重撃を行う。エンブレムが完成している場合、代わりに重撃 · 衡平な裁量を行う。<br><br><color style='color:#FFD780;'>重撃</color><br>一定のスタミナを消費し、迸る水環で敵に猛烈な攻撃を仕掛け、<color style='color:#80C0FF;'>水元素範囲ダメージ</color>を与える。<br><br><color style='color:#FFD780;'>重撃 · 衡平な裁量</color><br>荒れ狂う洪水を放ち、前方直線範囲内にいる敵に継続的な<color style='color:#80C0FF;'>水元素範囲ダメージ</color>を与える。<br>重撃 · 衡平な裁量はスタミナを消費しない。継続時間3秒。<br>HPが50%を超えている場合、衡平な裁量を発動中、ヌヴィレットは持続的にHPを消費する。<br><br><color style='color:#FFD780;'>落下攻撃</color><br>空中から水元素の力を凝集しながら落下し、地面に衝撃を与える。経路上の敵を攻撃し、落下時に<color style='color:#80C0FF;'>水元素範囲ダメージ</color>を与える。",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_A_Catalyst_MD",
                        "ParamDesc": [
                            {
                                "Desc": "1段ダメージ",
                                "ParamLevelList": [
                                    "54.577%",
                                    "58.67%",
                                    "62.763%",
                                    "68.221%",
                                    "72.314%",
                                    "76.407%",
                                    "81.865%",
                                    "87.323%",
                                    "92.781%",
                                    "98.238%",
                                    "103.696%",
                                    "109.154%",
                                    "115.976%",
                                    "122.798%",
                                    "129.62%"
                                ]
                            },
                            {
                                "Desc": "2段ダメージ",
                                "ParamLevelList": [
                                    "46.246%",
                                    "49.714%",
                                    "53.182%",
                                    "57.807%",
                                    "61.275%",
                                    "64.744%",
                                    "69.368%",
                                    "73.993%",
                                    "78.618%",
                                    "83.242%",
                                    "87.867%",
                                    "92.491%",
                                    "98.272%",
                                    "104.053%",
                                    "109.833%"
                                ]
                            },
                            {
                                "Desc": "3段ダメージ",
                                "ParamLevelList": [
                                    "72.338%",
                                    "77.763%",
                                    "83.188%",
                                    "90.422%",
                                    "95.847%",
                                    "101.273%",
                                    "108.506%",
                                    "115.74%",
                                    "122.974%",
                                    "130.208%",
                                    "137.441%",
                                    "144.675%",
                                    "153.717%",
                                    "162.76%",
                                    "171.802%"
                                ]
                            },
                            {
                                "Desc": "重撃ダメージ",
                                "ParamLevelList": [
                                    "136.8%",
                                    "147.06%",
                                    "157.32%",
                                    "171.0%",
                                    "181.26%",
                                    "191.52%",
                                    "205.2%",
                                    "218.88%",
                                    "232.56%",
                                    "246.24%",
                                    "259.92%",
                                    "273.6%",
                                    "290.7%",
                                    "307.8%",
                                    "324.9%"
                                ]
                            },
                            {
                                "Desc": "重撃スタミナ消費",
                                "ParamLevelList": [
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0",
                                    "50.0"
                                ]
                            },
                            {
                                "Desc": "重撃 · 衡平な裁量の継続ダメージ",
                                "ParamLevelList": [
                                    "7.319%HP上限",
                                    "7.914%HP上限",
                                    "8.51%HP上限",
                                    "9.361%HP上限",
                                    "9.957%HP上限",
                                    "10.638%HP上限",
                                    "11.574%HP上限",
                                    "12.51%HP上限",
                                    "13.446%HP上限",
                                    "14.467%HP上限",
                                    "15.488%HP上限",
                                    "16.509%HP上限",
                                    "17.531%HP上限",
                                    "18.552%HP上限",
                                    "19.573%HP上限"
                                ]
                            },
                            {
                                "Desc": "HP回復",
                                "ParamLevelList": [
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個",
                                    "16.0%HP上限/1個"
                                ]
                            },
                            {
                                "Desc": "HP消費",
                                "ParamLevelList": [
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒",
                                    "8.0%HP上限/0.5秒"
                                ]
                            },
                            {
                                "Desc": "落下期間のダメージ",
                                "ParamLevelList": [
                                    "56.829%",
                                    "61.454%",
                                    "66.08%",
                                    "72.688%",
                                    "77.314%",
                                    "82.6%",
                                    "89.869%",
                                    "97.138%",
                                    "104.406%",
                                    "112.336%",
                                    "120.266%",
                                    "128.195%",
                                    "136.125%",
                                    "144.054%",
                                    "151.984%"
                                ]
                            },
                            {
                                "Desc": "低空/高空落下攻撃ダメージ",
                                "ParamLevelList": [
                                    "113.634%/141.934%",
                                    "122.883%/153.487%",
                                    "132.132%/165.04%",
                                    "145.345%/181.544%",
                                    "154.594%/193.097%",
                                    "165.165%/206.3%",
                                    "179.7%/224.454%",
                                    "194.234%/242.609%",
                                    "208.769%/260.763%",
                                    "224.624%/280.568%",
                                    "240.48%/300.373%",
                                    "256.336%/320.178%",
                                    "272.192%/339.982%",
                                    "288.048%/359.787%",
                                    "303.904%/379.592%"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "涙よ、私は必ずや償おう",
                        "Desc": "立ち騒ぐ瀑を降らせ、ヌヴィレットのHP上限を基に、前方の敵へ<color style='color:#80C0FF;'>水元素範囲ダメージ</color>を与える。敵に命中後、近くに源水の雫を3個生成する。<br><br><color style='color:#FFD780;'>アルケー：プネウマ</color><br>立ち騒ぐ瀑を降らせた後、敵を貫く霊息の棘が生成され、プネウマを帯びた<color style='color:#80C0FF;'>水元素ダメージ</color>を与える。一定時間ごとに発動が可能。<br><br><i>「法律は諸々の悪行を抑えられるが、罪そのものを消すことはできない。」</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_S_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "スキルダメージ",
                                "ParamLevelList": [
                                    "12.864%HP上限",
                                    "13.829%HP上限",
                                    "14.794%HP上限",
                                    "16.08%HP上限",
                                    "17.045%HP上限",
                                    "18.01%HP上限",
                                    "19.296%HP上限",
                                    "20.582%HP上限",
                                    "21.869%HP上限",
                                    "23.155%HP上限",
                                    "24.442%HP上限",
                                    "25.728%HP上限",
                                    "27.336%HP上限",
                                    "28.944%HP上限",
                                    "30.552%HP上限"
                                ]
                            },
                            {
                                "Desc": "霊息の棘のダメージ",
                                "ParamLevelList": [
                                    "20.8%",
                                    "22.36%",
                                    "23.92%",
                                    "26.0%",
                                    "27.56%",
                                    "29.12%",
                                    "31.2%",
                                    "33.28%",
                                    "35.36%",
                                    "37.44%",
                                    "39.52%",
                                    "41.6%",
                                    "44.2%",
                                    "46.8%",
                                    "49.4%"
                                ]
                            },
                            {
                                "Desc": "霊息の棘の間隔",
                                "ParamLevelList": [
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒",
                                    "10.0秒"
                                ]
                            },
                            {
                                "Desc": "源水の雫の継続時間",
                                "ParamLevelList": [
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒",
                                    "15.0秒"
                                ]
                            },
                            {
                                "Desc": "クールタイム",
                                "ParamLevelList": [
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒",
                                    "12.0秒"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "海よ、私は帰ってきた",
                        "Desc": "迸る怒涛を放ち、ヌヴィレットのHP上限を基に、<color style='color:#80C0FF;'>水元素範囲ダメージ</color>を与える。その後、近くに瀑を2つ降らせ、小範囲に<color style='color:#80C0FF;'>水元素ダメージ</color>を与える。前方の一定範囲内に源水の雫を6個生成する。<br><br><i>「法律は、公布されてようやく成り立つ。だがその上に、自然の法則は太古からあらゆる種族と世代を律してきたのだ。」</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "スキルダメージ",
                                "ParamLevelList": [
                                    "22.258%HP上限",
                                    "23.927%HP上限",
                                    "25.596%HP上限",
                                    "27.822%HP上限",
                                    "29.492%HP上限",
                                    "31.161%HP上限",
                                    "33.387%HP上限",
                                    "35.612%HP上限",
                                    "37.838%HP上限",
                                    "40.064%HP上限",
                                    "42.29%HP上限",
                                    "44.516%HP上限",
                                    "47.298%HP上限",
                                    "50.08%HP上限",
                                    "52.862%HP上限"
                                ]
                            },
                            {
                                "Desc": "瀑のダメージ",
                                "ParamLevelList": [
                                    "9.105%HP上限",
                                    "9.788%HP上限",
                                    "10.471%HP上限",
                                    "11.382%HP上限",
                                    "12.065%HP上限",
                                    "12.748%HP上限",
                                    "13.658%HP上限",
                                    "14.569%HP上限",
                                    "15.479%HP上限",
                                    "16.39%HP上限",
                                    "17.3%HP上限",
                                    "18.211%HP上限",
                                    "19.349%HP上限",
                                    "20.487%HP上限",
                                    "21.625%HP上限"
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
                        "Name": "古海継嗣の権威",
                        "Desc": "チームにいるキャラクターが敵に蒸発、凍結、感電、開花、水元素拡散または水元素結晶反応を起こすと、ヌヴィレットに「遺龍の栄光」効果を付与する。継続時間30秒、最大3層まで重ね掛け可能。層数に応じて、重撃 · 衡平な裁量は通常の110%/125%/160%分のダメージを与えられるようになる。<br>生成された「遺龍の栄光」効果は元素反応毎にカウントされる。",
                        "Icon": "UI_Talent_S_Neuvillette_05"
                    },
                    {
                        "Name": "至高なる審理の紀律",
                        "Desc": "現在HPが上限の30%を超えている場合、超えた分1%につき、ヌヴィレットの<color style='color:#80C0FF;'>水元素ダメージ</color>+0.6%。この効果によってアップできる水元素ダメージは最大30%までとなる。",
                        "Icon": "UI_Talent_S_Neuvillette_06"
                    },
                    {
                        "Name": "潮波のように集いて",
                        "Desc": "チーム内の自身のキャラクター全員が水中を素早く泳ぐ時、移動速度+15%。<br>同じ効果を持つ固有天賦との重ね掛け不可。",
                        "Icon": "UI_Talent_S_Neuvillette_07"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "尊栄の創定",
                        "Desc": "ヌヴィレット登場時、固有天賦「古海継嗣の権威」による「遺龍の栄光」を1層獲得する。固有天賦「古海継嗣の権威」を解放する必要がある。<br>さらに、集力 · 心証開示と重撃 · 衡平な裁量を発動時、ヌヴィレットの中断耐性がアップする。",
                        "Icon": "UI_Talent_S_Neuvillette_01"
                    },
                    {
                        "Level": 2,
                        "Name": "律法の懲罰",
                        "Desc": "固有天賦「古海継嗣の権威」は以下のように強化される。「遺龍の栄光」1層につき、重撃 · 衡平な裁量の会心ダメージ+14%。この方法でアップできる会心ダメージは最大42%まで。<br>固有天賦「古海継嗣の権威」を解放する必要がある。",
                        "Icon": "UI_Talent_S_Neuvillette_02"
                    },
                    {
                        "Level": 3,
                        "Name": "旧時の擬制",
                        "Desc": "<color style='color:#FFD780;'>通常攻撃 · 清きこと水の如し</color>のスキルLv.+3。<br>最大Lv.15まで。",
                        "Icon": "UI_Talent_U_Neuvillette_01"
                    },
                    {
                        "Level": 4,
                        "Name": "憐憫の玉冠",
                        "Desc": "ヌヴィレットがフィールド上にいる、かつ治療効果を受けた時、源水の雫を1個生成する。この効果は4秒毎に最大1回のみ発動可能。",
                        "Icon": "UI_Talent_S_Neuvillette_03"
                    },
                    {
                        "Level": 5,
                        "Name": "公義の裁定",
                        "Desc": "<color style='color:#FFD780;'>海よ、私は帰ってきた</color>のスキルLv.+3。<br>最大Lv.15まで。",
                        "Icon": "UI_Talent_U_Neuvillette_02"
                    },
                    {
                        "Level": 6,
                        "Name": "憤怒の報償",
                        "Desc": "重撃 · 衡平な裁量を発動時、ヌヴィレットは一定範囲内の源水の雫を吸収できる。源水の雫を1個吸収するごとに、重撃 · 衡平な裁量の継続時間+1秒。<br>さらに、重撃 · 衡平な裁量が敵に命中すると、2秒毎に追加で洪水を2つ放つ。洪水は1つにつき、ヌヴィレットのHP上限10%分の<color style='color:#80C0FF;'>水元素ダメージ</color>を与える。この方法によるダメージは、重撃 · 衡平な裁量のダメージと見なされる。",
                        "Icon": "UI_Talent_S_Neuvillette_04"
                    }
                ]
            }
        }
    }
}

var _AvatarAttackConfig_ = {
    "Neuvillette": {
        "AttackList": [
            {
                "Skill": "Normal ATK 1",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.0
                    ]
                },
                "AtkTag": "Normal ATK 1",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 10.233,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Normal ATK 2",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.0
                    ]
                },
                "AtkTag": "Normal ATK 2",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 8.67,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Normal ATK 3",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.5
                    ]
                },
                "AtkTag": "Normal ATK 3",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 13.563,
                "ForceType": 2,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Charged ATK",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        8.0,
                        3.0,
                        3.0
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 80.0,
                "ForceType": 3,
                "Force": [
                    480.0,
                    600.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Default",
                "AttackType": "Default"
            },
            {
                "Skill": "Equitable Judgment",
                "Shape": {
                    "Type": "Single",
                    "Size": []
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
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
                "StrikeType": "Default",
                "AttackType": "Range"
            },
            {
                "Skill": "Equitable Judgment Last Hit",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        15.0,
                        3.5,
                        3.0
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 25.0,
                "ForceType": 3,
                "Force": [
                    480.0,
                    600.0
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
                "Skill": "C6 Extra Power CA",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        0.5
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "C6 Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 25.0,
                "ForceType": 0,
                "Force": [
                    0.0,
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
                "Skill": "Elem Skill",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        6.0,
                        4.5
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 100.0,
                "ForceType": 2,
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
                "Skill": "Elem Skill - Spiritbreath Thorn",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        4.5,
                        4.0
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 0.0,
                "Poise": 20.0,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 1.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": false,
                "StrikeType": "Spear",
                "AttackType": "Melee"
            },
            {
                "Skill": "Elem Burst - First Hit",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        8.0,
                        5.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 100.0,
                "ForceType": 3,
                "Force": [
                    50.0,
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
                "Skill": "Elem Burst - Following Hits",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        5.0,
                        4.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Water",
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
                "StrikeType": "Default",
                "AttackType": "Range"
            },
            {
                "Skill": "Plunging",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.5
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 0.0,
                "Poise": 5.0,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Low Plunge",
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
                "Element": "Water",
                "GU": 1.0,
                "Poise": 50.0,
                "ForceType": 2,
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
                "AttackType": "Default"
            },
            {
                "Skill": "High Plunge",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        3.5,
                        2.0
                    ]
                },
                "AtkTag": "Plunge ATK",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 1.0,
                "Poise": 100.0,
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
                "StrikeType": "Default",
                "AttackType": "Default"
            },
            {
                "Skill": "Landscape Wet",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        3.0
                    ]
                },
                "AtkTag": "",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Water",
                "GU": 2.0,
                "Poise": 0.0,
                "ForceType": 0,
                "Force": [
                    0.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": false,
                "CanInfuse": false,
                "StrikeType": "Default",
                "AttackType": "Default"
            }
        ]
    }
}