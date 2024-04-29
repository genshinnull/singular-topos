// Auto Generated

var _AvatarDataConfig_ = {
    "Ayaka": {
        "BallList": [
            {
                "When": "Elem Skill hits monster",
                "DropArray": [
                    {
                        "Num": 4,
                        "Chance": 0.5
                    },
                    {
                        "Num": 5,
                        "Chance": 0.5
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
                "Skill": "During Alternate Sprint",
                "Endure": 0.6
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
    "Ayaka": {
        "Ver": {
            "L": {
                "BattleSkills": [
                    {
                        "Name": "일반 공격 · 카미사토류 · 경(傾)",
                        "Desc": "<color style='color:#FFD780;'>일반 공격</color><br>검으로 최대 5번 공격한다.<br><br><color style='color:#FFD780;'>강공격</color><br>일정 스태미나를 소모해 거합 중 연속으로 검풍을 방출한다.<br><br><color style='color:#FFD780;'>낙하 공격</color><br>공중에서 땅을 내려찍어 경로상의 적을 공격하고 착지 시 범위 피해를 준다",
                        "Num": 1,
                        "Lock": 5.0,
                        "Icon": "Skill_A_01",
                        "ParamDesc": [
                            {
                                "Desc": "1단 공격 피해",
                                "ParamLevelList": [
                                    "45.725%",
                                    "49.447%",
                                    "53.169%",
                                    "58.486%",
                                    "62.208%",
                                    "66.461%",
                                    "72.31%",
                                    "78.158%",
                                    "84.007%",
                                    "90.387%",
                                    "96.768%",
                                    "103.148%",
                                    "109.528%",
                                    "115.908%",
                                    "122.289%"
                                ]
                            },
                            {
                                "Desc": "2단 공격 피해",
                                "ParamLevelList": [
                                    "48.685%",
                                    "52.647%",
                                    "56.61%",
                                    "62.271%",
                                    "66.234%",
                                    "70.762%",
                                    "76.99%",
                                    "83.217%",
                                    "89.444%",
                                    "96.237%",
                                    "103.03%",
                                    "109.823%",
                                    "116.617%",
                                    "123.41%",
                                    "130.203%"
                                ]
                            },
                            {
                                "Desc": "3단 공격 피해",
                                "ParamLevelList": [
                                    "62.622%",
                                    "67.719%",
                                    "72.816%",
                                    "80.098%",
                                    "85.195%",
                                    "91.02%",
                                    "99.03%",
                                    "107.039%",
                                    "115.049%",
                                    "123.787%",
                                    "132.525%",
                                    "141.263%",
                                    "150.0%",
                                    "158.739%",
                                    "167.477%"
                                ]
                            },
                            {
                                "Desc": "4단 공격 피해",
                                "ParamLevelList": [
                                    "22.646%*3",
                                    "24.49%*3",
                                    "26.333%*3",
                                    "28.966%*3",
                                    "30.81%*3",
                                    "32.916%*3",
                                    "35.813%*3",
                                    "38.71%*3",
                                    "41.606%*3",
                                    "44.766%*3",
                                    "47.926%*3",
                                    "51.086%*3",
                                    "54.246%*3",
                                    "57.406%*3",
                                    "60.566%*3"
                                ]
                            },
                            {
                                "Desc": "5단 공격 피해",
                                "ParamLevelList": [
                                    "78.182%",
                                    "84.545%",
                                    "90.909%",
                                    "100.0%",
                                    "106.363%",
                                    "113.636%",
                                    "123.636%",
                                    "133.636%",
                                    "143.636%",
                                    "154.545%",
                                    "165.454%",
                                    "176.364%",
                                    "187.273%",
                                    "198.182%",
                                    "209.091%"
                                ]
                            },
                            {
                                "Desc": "강공격 피해",
                                "ParamLevelList": [
                                    "55.126%*3",
                                    "59.613%*3",
                                    "64.1%*3",
                                    "70.51%*3",
                                    "74.997%*3",
                                    "80.125%*3",
                                    "87.176%*3",
                                    "94.227%*3",
                                    "101.278%*3",
                                    "108.97%*3",
                                    "116.662%*3",
                                    "124.354%*3",
                                    "132.046%*3",
                                    "139.738%*3",
                                    "147.43%*3"
                                ]
                            },
                            {
                                "Desc": "강공격 스태미나 소모",
                                "ParamLevelList": [
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt",
                                    "20.0pt"
                                ]
                            },
                            {
                                "Desc": "낙하 기간 피해",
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
                                "Desc": "저공/고공 추락 충격 피해",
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
                        "Name": "카미사토류 · 얼음꽃",
                        "Desc": "활짝 핀 얼음꽃을 소환한 뒤 주위의 적을 공중에 띄워 <color style='color:#99FFFF;'>얼음 원소 범위 피해</color>를 준다.<br><br><i>「맑은 구름과 희미한 달빛이 내린 밤, 집념은 안개와 같아 어지러운 마음 쓸쓸히 먼 곳을 바라보네」</i>",
                        "Num": 1,
                        "Lock": 5.0,
                        "Icon": "Skill_S_Ayaka_01",
                        "ParamDesc": [
                            {
                                "Desc": "스킬 피해",
                                "ParamLevelList": [
                                    "239.2%",
                                    "257.14%",
                                    "275.08%",
                                    "299.0%",
                                    "316.94%",
                                    "334.88%",
                                    "358.8%",
                                    "382.72%",
                                    "406.64%",
                                    "430.56%",
                                    "454.48%",
                                    "478.4%",
                                    "508.3%",
                                    "538.2%",
                                    "568.1%"
                                ]
                            },
                            {
                                "Desc": "재사용 대기시간",
                                "ParamLevelList": [
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초",
                                    "10.0초"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "카미사토류 · 멸망의 서리",
                        "Desc": "독특한 자태로 차가운 서리를 모아 앞으로 나아가는 서리의 관문을 방출한다.<br><br><color style='color:#FFD780;'>서리의 관문</color><br> · 칼날처럼 날카로운 서리 바람으로 지속해서 접촉한 적을 베어 <color style='color:#99FFFF;'>얼음 원소 피해</color>를 준다.<br> · 지속 시간이 끝나면 피어나 <color style='color:#99FFFF;'>얼음 원소 범위 피해</color>를 준다.<br><br><i>「흩날리는 눈발이 백로를 적시면, 그리움은 서리처럼 쌓이고 마음속엔 안타까움만 가득하네」</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Ayaka",
                        "ParamDesc": [
                            {
                                "Desc": "절단 피해",
                                "ParamLevelList": [
                                    "112.3%",
                                    "120.722%",
                                    "129.145%",
                                    "140.375%",
                                    "148.798%",
                                    "157.22%",
                                    "168.45%",
                                    "179.68%",
                                    "190.91%",
                                    "202.14%",
                                    "213.37%",
                                    "224.6%",
                                    "238.637%",
                                    "252.675%",
                                    "266.712%"
                                ]
                            },
                            {
                                "Desc": "만개 피해",
                                "ParamLevelList": [
                                    "168.45%",
                                    "181.084%",
                                    "193.718%",
                                    "210.562%",
                                    "223.196%",
                                    "235.83%",
                                    "252.675%",
                                    "269.52%",
                                    "286.365%",
                                    "303.21%",
                                    "320.055%",
                                    "336.9%",
                                    "357.956%",
                                    "379.012%",
                                    "400.0%"
                                ]
                            },
                            {
                                "Desc": "지속 시간",
                                "ParamLevelList": [
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초",
                                    "5.0초"
                                ]
                            },
                            {
                                "Desc": "재사용 대기시간",
                                "ParamLevelList": [
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초",
                                    "20.0초"
                                ]
                            },
                            {
                                "Desc": "원소 에너지",
                                "ParamLevelList": [
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0",
                                    "80.0"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "카미사토류 · 싸락눈 걸음",
                        "Desc": "<color style='color:#FFD780;'>대시를 대체한다.</color><br>부서진 얼음에 몸을 숨긴 후 스태미나를 소모해 빠른 속도로 이동한다.<br><br>해당 상태에서 카미사토 아야카는 수면 위를 빠르게 이동할 수 있다.<br>싸락눈 걸음 상태 종료 후 모습을 드러낼 때 아래의 효과가 발생한다:<br> · 얼음의 힘을 방출해 주변의 적에게 <color style='color:#99FFFF;'>얼음 원소를 부착</color>한다.<br> · 한기를 검에 모아 카미사토 아야카는 짧은 시간 동안 <color style='color:#99FFFF;'>얼음 원소 부여 효과</color>를 얻게 된다.<br><br><i>「물방울은 깃털을 적시고 순식간에 사라지는데, 백로가 물 위를 걷는다고 어찌 원망할 수 있겠는가?」</i>",
                        "Num": 1,
                        "Lock": 5.0,
                        "Icon": "Skill_S_Ayaka_02",
                        "ParamDesc": [
                            {
                                "Desc": "발동 시 소모 스태미나",
                                "ParamLevelList": [
                                    "10.0pt"
                                ]
                            },
                            {
                                "Desc": "지속 스태미나 소모",
                                "ParamLevelList": [
                                    "초당 15.0pt"
                                ]
                            },
                            {
                                "Desc": "원소 부여 지속 시간",
                                "ParamLevelList": [
                                    "5.0초"
                                ]
                            }
                        ]
                    }
                ],
                "PassiveSkills": [
                    {
                        "Name": "천죄국죄 진사",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 얼음꽃</color> 발동 후 6초 동안 카미사토 아야카의 일반 공격과 강공격으로 주는 피해가 30% 증가한다",
                        "Icon": "UI_Talent_S_Ayaka_05"
                    },
                    {
                        "Name": "한천선명 축사",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 싸락눈 걸음</color>이 종료될 때 방출되는 차가운 얼음이 적에게 명중 시, 카미사토 아야카는 아래의 효과를 획득한다:<br> · 스태미나를 10pt 회복한다.<br> · <color style='color:#99FFFF;'>얼음 원소 피해 보너스</color>를 18% 획득한다. 지속 시간: 10초",
                        "Icon": "UI_Talent_S_Ayaka_06"
                    },
                    {
                        "Name": "감별 노하우",
                        "Desc": "무기 돌파 소재 합성 시 10%의 확률로 생산량의 2배를 획득한다",
                        "Icon": "UI_Talent_Combine_Weapon_Double"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "서리에 검게 물든 벚꽃",
                        "Desc": "카미사토 아야카의 일반 공격 혹은 강공격이 적에게 <color style='color:#99FFFF;'>얼음 원소 피해</color>를 주면, 50%의 확률로 <color style='color:#FFD780;'>카미사토류 · 얼음꽃</color>의 재사용 대기시간이 0.3초 감소한다. 해당 효과는 0.1초마다 1회만 발동한다",
                        "Icon": "UI_Talent_S_Ayaka_01"
                    },
                    {
                        "Level": 2,
                        "Name": "삼중 서리 관문",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 멸망의 서리</color> 발동 시 추가로 작은 규모의 서리의 관문 2개를 생성해 각각 기존 공격력 20%의 피해를 준다",
                        "Icon": "UI_Talent_S_Ayaka_02"
                    },
                    {
                        "Level": 3,
                        "Name": "흩날리는 카미후부키",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 멸망의 서리</color>의 스킬 레벨+3<br>최대 Lv.15까지 상승",
                        "Icon": "UI_Talent_U_Ayaka_02"
                    },
                    {
                        "Level": 4,
                        "Name": "영고성쇠",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 멸망의 서리</color>로 생성된 서리의 관문이 주는 피해를 받은 적의 방어력이 30% 감소한다. 지속 시간: 6초",
                        "Icon": "UI_Talent_S_Ayaka_03"
                    },
                    {
                        "Level": 5,
                        "Name": "화운종월경",
                        "Desc": "<color style='color:#FFD780;'>카미사토류 · 얼음꽃</color>의 스킬 레벨+3<br>최대 Lv.15까지 상승",
                        "Icon": "UI_Talent_U_Ayaka_01"
                    },
                    {
                        "Level": 6,
                        "Name": "물에 비친 달",
                        "Desc": "카미사토 아야카가 10초마다 「살얼음의 춤」 상태를 획득해 강공격으로 주는 피해가 298% 증가한다. 살얼음의 춤 효과는 강공격이 적을 명중하고 0.5초 후에 사라지며 다시 카운트다운이 시작된다",
                        "Icon": "UI_Talent_S_Ayaka_04"
                    }
                ]
            }
        }
    }
}

var _AvatarAttackConfig_ = {
    "Ayaka": {
        "AttackList": [
            {
                "Skill": "Elem Skill",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        4.5,
                        2.5
                    ]
                },
                "AtkTag": "Elem Skill",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Ice",
                "GU": 2.0,
                "Poise": 110.0,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Elem Burst - Cutting",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        3.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Ice",
                "GU": 1.0,
                "Poise": 30.0,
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
                "AttackType": "Default"
            },
            {
                "Skill": "Elem Burst - Bloom",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        5.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Ice",
                "GU": 1.0,
                "Poise": 30.0,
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
                "Skill": "Elem Burst - C2 Cutting",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.5
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Ice",
                "GU": 1.0,
                "Poise": 30.0,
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
                "StrikeType": "Slash",
                "AttackType": "Default"
            },
            {
                "Skill": "Elem Burst - C2 Bloom",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        3.0
                    ]
                },
                "AtkTag": "Elem Burst",
                "AttTag": "Q Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Ice",
                "GU": 1.0,
                "Poise": 30.0,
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
                "Skill": "Alternate Sprint End",
                "Shape": {
                    "Type": "Single",
                    "Size": []
                },
                "AtkTag": "",
                "AttTag": "",
                "AttGrp": "Independent",
                "Element": "Ice",
                "GU": 1.0,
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
            },
            {
                "Skill": "Normal ATK 1",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        1.6
                    ]
                },
                "AtkTag": "Normal ATK 1",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 42.5,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.03,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 2",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        1.2,
                        2.5
                    ]
                },
                "AtkTag": "Normal ATK 2",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 44.1,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.03,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 3",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        2.8,
                        1.5,
                        60.0
                    ]
                },
                "AtkTag": "Normal ATK 3",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 55.2,
                "ForceType": 2,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.06,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 4-1",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        1.6,
                        1.5
                    ]
                },
                "AtkTag": "Normal ATK 4",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 19.68,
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
                "Skill": "Normal ATK 4-2",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        1.6,
                        1.5
                    ]
                },
                "AtkTag": "Normal ATK 4",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 19.68,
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
                "Skill": "Normal ATK 4-3",
                "Shape": {
                    "Type": "Cylinder",
                    "Size": [
                        1.6
                    ]
                },
                "AtkTag": "Normal ATK 4",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 19.68,
                "ForceType": 1,
                "Force": [
                    200.0,
                    0.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.03,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 5",
                "Shape": {
                    "Type": "Cuboid",
                    "Size": [
                        5.0,
                        2.3,
                        1.0
                    ]
                },
                "AtkTag": "Normal ATK 5",
                "AttTag": "NA Group",
                "AttGrp": "2.5s / 3 hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 74.1,
                "ForceType": 3,
                "Force": [
                    655.0,
                    800.0
                ],
                "Blunt": false,
                "Arkhe": 0.0,
                "HTime": 0.0,
                "HScale": 0.0,
                "BeHalt": true,
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 5",
                "Shape": {
                    "Type": "Single",
                    "Size": []
                },
                "AtkTag": "Normal ATK 5",
                "AttTag": "CA Group",
                "AttGrp": "Avatar_Pole_ExtraAttack",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 74.1,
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
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Normal ATK 5",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        0.8
                    ]
                },
                "AtkTag": "Normal ATK 5",
                "AttTag": "NA Group",
                "AttGrp": "Avatar_Pole_ExtraAttack",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 74.1,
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
                "CanInfuse": true,
                "StrikeType": "Slash",
                "AttackType": "Melee"
            },
            {
                "Skill": "Charged ATK x3",
                "Shape": {
                    "Type": "Sphere",
                    "Size": [
                        1.0
                    ]
                },
                "AtkTag": "Charged ATK",
                "AttTag": "CA Group",
                "AttGrp": "0.5s / ∞ hits",
                "Element": "Phys",
                "GU": 1.0,
                "Poise": 40.0,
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
                "Skill": "High Plunge",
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
            }
        ]
    }
}