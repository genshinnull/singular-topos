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
                        "Name": "Подобно водной глади",
                        "Desc": "<color style='color:#FFD780;'>Обычная атака</color><br>Легко помахивает тростью, приказывая волнам выполнить до 3 атак, которые наносят <color style='color:#80C0FF;'>Гидро урон</color>.<br><br><color style='color:#FFD780;'>Заряженная атака Облечение: Судебная оценка</color><br>Заряжаясь, Нёвиллет собирает силу вод и создаёт Печать арбитража. В этом состоянии Нёвиллет может передвигаться и менять направление перемещения, а также поглощать Капли источника в определённом радиусе.<br>Каждая поглощённая Капля увеличивает скорость создания Печати и восстанавливает HP Нёвиллета.<br>Когда заряжание остановлено, а создание Печати арбитража ещё не завершено, он проведёт заряженную атаку. Если создание завершено, он выполнит заряженную атаку: Взвешенный вердикт.<br><br><color style='color:#FFD780;'>Заряженная атака</color><br>Тратит определённое количество выносливости и атакует врагов яростным кольцом воды, нанося <color style='color:#80C0FF;'>Гидро урон по площади</color>.<br><br><color style='color:#FFD780;'>Заряженная атака: Взвешенный вердикт</color><br>Выпускает клокочущие потоки, которые наносят периодический <color style='color:#80C0FF;'>Гидро урон по площади</color> по прямой линии врагам впереди.<br>Заряженная атака: Взвешенный вердикт не расходует выносливость и длится 3 сек.<br>Если HP выше 50%, во время применения этой атаки Нёвиллет постоянно теряет HP.<br><br><color style='color:#FFD780;'>Атака в падении</color><br>Собрав мощь гидро, Нёвиллет Стремительно падает на землю, атакуя всех врагов на пути. Приземлившись, наносит <color style='color:#80C0FF;'>Гидро урон по площади</color>.",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_A_Catalyst_MD",
                        "ParamDesc": [
                            {
                                "Desc": "Урон атаки 1",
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
                                "Desc": "Урон атаки 2",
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
                                "Desc": "Урон атаки 3",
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
                                "Desc": "Урон заряженной атаки",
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
                                "Desc": "Потребление выносливости",
                                "ParamLevelList": [
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед.",
                                    "50.0 ед."
                                ]
                            },
                            {
                                "Desc": "Периодический урон заряженной атаки: Взвешенный вердикт",
                                "ParamLevelList": [
                                    "7.319% макс. HP",
                                    "7.914% макс. HP",
                                    "8.51% макс. HP",
                                    "9.361% макс. HP",
                                    "9.957% макс. HP",
                                    "10.638% макс. HP",
                                    "11.574% макс. HP",
                                    "12.51% макс. HP",
                                    "13.446% макс. HP",
                                    "14.467% макс. HP",
                                    "15.488% макс. HP",
                                    "16.509% макс. HP",
                                    "17.531% макс. HP",
                                    "18.552% макс. HP",
                                    "19.573% макс. HP"
                                ]
                            },
                            {
                                "Desc": "Восстановление HP",
                                "ParamLevelList": [
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля",
                                    "16.0% макс. HP/капля"
                                ]
                            },
                            {
                                "Desc": "Потеря HP",
                                "ParamLevelList": [
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек.",
                                    "8.0% макс. HP/0.5 сек."
                                ]
                            },
                            {
                                "Desc": "Урон в падении",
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
                                "Desc": "Урон низкого/высокого удара",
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
                        "Name": "О слёзы, я воздам",
                        "Desc": "Призывает Бушующий ливень, который наносит врагам впереди <color style='color:#80C0FF;'>Гидро урон по площади</color>, зависящий от макс. HP Нёвиллета. После попадания по врагу будет создано 3 Капли источника поблизости.<br><br><color style='color:#FFD780;'>Архэ: Пневма</color><br>С некоторым интервалом, после Бушующего ливня нисходит пронзающая врагов Игла дыхания душ, которая наносит <color style='color:#80C0FF;'>Гидро урон</color> пневмы.<br><br><i>«Закон может пресечь всевозможные преступления, но искоренить само зло он не способен».</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_S_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "Урон навыка",
                                "ParamLevelList": [
                                    "12.864% макс. HP",
                                    "13.829% макс. HP",
                                    "14.794% макс. HP",
                                    "16.08% макс. HP",
                                    "17.045% макс. HP",
                                    "18.01% макс. HP",
                                    "19.296% макс. HP",
                                    "20.582% макс. HP",
                                    "21.869% макс. HP",
                                    "23.155% макс. HP",
                                    "24.442% макс. HP",
                                    "25.728% макс. HP",
                                    "27.336% макс. HP",
                                    "28.944% макс. HP",
                                    "30.552% макс. HP"
                                ]
                            },
                            {
                                "Desc": "Урон Иглы дыхания душ",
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
                                "Desc": "Интервал Иглы дыхания душ",
                                "ParamLevelList": [
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек.",
                                    "10.0 сек."
                                ]
                            },
                            {
                                "Desc": "Длительность Капли источника",
                                "ParamLevelList": [
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек.",
                                    "15.0 сек."
                                ]
                            },
                            {
                                "Desc": "Время отката",
                                "ParamLevelList": [
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек.",
                                    "12.0 сек."
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "О волны, я возвратился",
                        "Desc": "Выпускает сокрушающую волну, которая наносит <color style='color:#80C0FF;'>Гидро урон по площади</color> пропорциональный макс. HP Нёвиллета. Вскоре поблизости нисходит 2 ливня, наносящие <color style='color:#80C0FF;'>Гидро урон</color> по несколько меньшей площади, а в определённом радиусе впереди создаётся 6 Капель источника.<br><br><i>«Законы вступают в силу только после их оглашения. Более того, а законы природы управляли жизнью всех созданий с незапамятных времён».</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "Урон навыка",
                                "ParamLevelList": [
                                    "22.258% макс. HP",
                                    "23.927% макс. HP",
                                    "25.596% макс. HP",
                                    "27.822% макс. HP",
                                    "29.492% макс. HP",
                                    "31.161% макс. HP",
                                    "33.387% макс. HP",
                                    "35.612% макс. HP",
                                    "37.838% макс. HP",
                                    "40.064% макс. HP",
                                    "42.29% макс. HP",
                                    "44.516% макс. HP",
                                    "47.298% макс. HP",
                                    "50.08% макс. HP",
                                    "52.862% макс. HP"
                                ]
                            },
                            {
                                "Desc": "Урон ливня",
                                "ParamLevelList": [
                                    "9.105% макс. HP",
                                    "9.788% макс. HP",
                                    "10.471% макс. HP",
                                    "11.382% макс. HP",
                                    "12.065% макс. HP",
                                    "12.748% макс. HP",
                                    "13.658% макс. HP",
                                    "14.569% макс. HP",
                                    "15.479% макс. HP",
                                    "16.39% макс. HP",
                                    "17.3% макс. HP",
                                    "18.211% макс. HP",
                                    "19.349% макс. HP",
                                    "20.487% макс. HP",
                                    "21.625% макс. HP"
                                ]
                            },
                            {
                                "Desc": "Время отката",
                                "ParamLevelList": [
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек.",
                                    "18.0 сек."
                                ]
                            },
                            {
                                "Desc": "Потребление энергии",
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
                        "Name": "Наследник древнего моря",
                        "Desc": "Когда персонаж в отряде активирует на противнике реакции Пар, Заморозка, Заряжен, Бутонизация, Гидро Рассеивание или Гидро Кристалл, Нёвиллет получает 1 уровень Былой славы драконов. Эффект длится 30 сек. и складывается до 3 раз. Эффект повышает урон заряженной атаки: Взвешенный вердикт на 110%/125%/160% соответственно от её первоначального урона.<br>Уровни Былой славы драконов каждого типа реакции существуют независимо друг от друга.",
                        "Icon": "UI_Talent_S_Neuvillette_05"
                    },
                    {
                        "Name": "Дисциплина высшего арбитра",
                        "Desc": "За каждый 1% текущего HP свыше 30% макс. HP Нёвиллет получает 0,6% <color style='color:#80C0FF;'>бонус Гидро урона</color>. Полученный таким образом бонус может составлять до 30%.",
                        "Icon": "UI_Talent_S_Neuvillette_06"
                    },
                    {
                        "Name": "Собирайтесь подобно волнам",
                        "Desc": "Увеличивает скорость спринта всех членов отряда под водой на 15%.<br>Не суммируется с пассивными талантами, дающими точно такие же эффекты.",
                        "Icon": "UI_Talent_S_Neuvillette_07"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "Основа почёта",
                        "Desc": "Когда Нёвиллет выходит на поле боя, он получает 1 уровень Былой славы драконов пассивного таланта Наследник древнего моря. Требуется разблокировать пассивный талант «Наследник древнего моря».<br>Кроме того, во время применения заряженной атаки Облечение: Судебная оценка и заряженной атаки: Взвешенный вердикт его сопротивление прерыванию увеличивается.",
                        "Icon": "UI_Talent_S_Neuvillette_01"
                    },
                    {
                        "Level": 2,
                        "Name": "Приказание закона",
                        "Desc": "Усиливает пассивный талант Наследник древнего моря: каждый уровень Былой славы драконов повышает крит. урон заряженной атаки: Взвешенный вердикт на 14%. Увеличение, полученное таким образом, не может превышать 42%.<br>Требуется разблокировать пассивный талант «Наследник древнего моря».",
                        "Icon": "UI_Talent_S_Neuvillette_02"
                    },
                    {
                        "Level": 3,
                        "Name": "Древний вымысел",
                        "Desc": "Увеличивает уровень навыка <color style='color:#FFD780;'>Подобно водной глади</color> на 3.<br>Макс. уровень: 15",
                        "Icon": "UI_Talent_U_Neuvillette_01"
                    },
                    {
                        "Level": 4,
                        "Name": "Венец сострадания",
                        "Desc": "Когда Нёвиллет находится на поле боя и получает лечение, создаётся 1 Капля источника. Эффект может возникнуть раз в 4 сек.",
                        "Icon": "UI_Talent_S_Neuvillette_03"
                    },
                    {
                        "Level": 5,
                        "Name": "Общепризнанный приговор",
                        "Desc": "Увеличивает уровень навыка <color style='color:#FFD780;'>О волны, я возвратился</color> на 3.<br>Макс. уровень: 15",
                        "Icon": "UI_Talent_U_Neuvillette_02"
                    },
                    {
                        "Level": 6,
                        "Name": "Гневное воздаяние",
                        "Desc": "Во время применения заряженной атаки: Взвешенный вердикт Нёвиллет может поглощать Капли источника в определённом радиусе. Каждая поглощённая Капля увеличивает длительность заряженной атаки: Взвешенный вердикт на 1 сек.<br>Кроме того, при попадании заряженной атаки: Взвешенный вердикт каждые 2 сек. будут дополнительно выпускаться 2 течения, каждое из которых наносит <color style='color:#80C0FF;'>Гидро урон</color>, равный 10% от макс. HP Нёвиллета. Этот урон считается уроном заряженной атаки: Взвешенный вердикт.",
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