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
                        "Name": "Normal Attack: Abductive Reasoning",
                        "Desc": "<color style='color:#FFD780;'>Normal Attack</color><br>Performs up to 5 rapid strikes.<br><br><color style='color:#FFD780;'>Charged Attack</color><br>Consumes a certain amount of Stamina to unleash 2 rapid sword strikes.<br><br><color style='color:#FFD780;'>Plunging Attack</color><br>Plunges from mid-air to strike the ground below, damaging opponents along the path and dealing AoE DMG upon impact.",
                        "Num": 1,
                        "Lock": 5.0,
                        "Icon": "Skill_A_01",
                        "ParamDesc": [
                            {
                                "Desc": "1-Hit DMG",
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
                                "Desc": "2-Hit DMG",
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
                                "Desc": "3-Hit DMG",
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
                                "Desc": "4-Hit DMG",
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
                                "Desc": "5-Hit DMG",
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
                                "Desc": "Charged Attack DMG",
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
                                "Desc": "Charged Attack Stamina Cost",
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
                                "Desc": "Plunge DMG",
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
                                "Desc": "Low/High Plunge DMG",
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
                        "Name": "Universality: An Elaboration on Form",
                        "Desc": "Rushes forward, dealing <color style='color:#99FF88;'>Dendro DMG</color> to nearby opponents when the rush ends, causing a Chisel-Light Mirror to form.<br>Holding this skill will cause it to behave differently.<br><br><color style='color:#FFD780;'>Hold</color><br>Enters Aiming Mode to adjust the direction of Alhaitham's rush attack.<br><br><color style='color:#FFD780;'>Chisel-Light Mirror</color><br>When this skill is unleashed, Alhaitham will generate 1 Chisel-Light Mirror. If there are no Mirrors at this time, he will generate 1 additional Mirror. Chisel-Light Mirrors will have the following properties:<br> · When he possesses Chisel-Light Mirrors, Alhaitham's Normal, Charged, and Plunging Attacks will be converted to <color style='color:#99FF88;'>Dendro DMG</color>. This cannot be overridden.<br> · When attacks of the aforementioned kind hit opponents, the Chisel-Light Mirrors will unleash a Projection Attack that deals <color style='color:#99FF88;'>AoE Dendro DMG</color> based on the number of Mirrors on the field.<br> · A total of 3 Chisel-Light Mirrors can exist at once.<br> · The Chisel-Light Mirrors will disappear one after the other over time, and will all disappear when Alhaitham leaves the field.<br><br><i>\"Truth inherently exists amidst uncertainty. Even the greatest of scholars are not immune to error.\"</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_S_Alhatham_01",
                        "ParamDesc": [
                            {
                                "Desc": "Rush Attack DMG",
                                "ParamLevelList": [
                                    "193.6% ATK+154.88% Elemental Mastery",
                                    "208.12% ATK+166.496% Elemental Mastery",
                                    "222.64% ATK+178.112% Elemental Mastery",
                                    "242.0% ATK+193.6% Elemental Mastery",
                                    "256.52% ATK+205.216% Elemental Mastery",
                                    "271.04% ATK+216.832% Elemental Mastery",
                                    "290.4% ATK+232.32% Elemental Mastery",
                                    "309.76% ATK+247.808% Elemental Mastery",
                                    "329.12% ATK+263.296% Elemental Mastery",
                                    "348.48% ATK+278.784% Elemental Mastery",
                                    "367.84% ATK+294.272% Elemental Mastery",
                                    "387.2% ATK+309.76% Elemental Mastery",
                                    "411.4% ATK+329.12% Elemental Mastery",
                                    "435.6% ATK+348.48% Elemental Mastery",
                                    "459.8% ATK+367.84% Elemental Mastery"
                                ]
                            },
                            {
                                "Desc": "Projection Attack Interval",
                                "ParamLevelList": [
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s",
                                    "1.6s"
                                ]
                            },
                            {
                                "Desc": "1-Mirror Projection Attack DMG",
                                "ParamLevelList": [
                                    "67.2% ATK+134.4% Elemental Mastery",
                                    "72.24% ATK+144.48% Elemental Mastery",
                                    "77.28% ATK+154.56% Elemental Mastery",
                                    "84.0% ATK+168.0% Elemental Mastery",
                                    "89.04% ATK+178.08% Elemental Mastery",
                                    "94.08% ATK+188.16% Elemental Mastery",
                                    "100.8% ATK+201.6% Elemental Mastery",
                                    "107.52% ATK+215.04% Elemental Mastery",
                                    "114.24% ATK+228.48% Elemental Mastery",
                                    "120.96% ATK+241.92% Elemental Mastery",
                                    "127.68% ATK+255.36% Elemental Mastery",
                                    "134.4% ATK+268.8% Elemental Mastery",
                                    "142.8% ATK+285.6% Elemental Mastery",
                                    "151.2% ATK+302.4% Elemental Mastery",
                                    "159.6% ATK+319.2% Elemental Mastery"
                                ]
                            },
                            {
                                "Desc": "2-Mirror Projection Attack DMG",
                                "ParamLevelList": [
                                    "(67.2% ATK+134.4% Elemental Mastery)×2",
                                    "(72.24% ATK+144.48% Elemental Mastery)×2",
                                    "(77.28% ATK+154.56% Elemental Mastery)×2",
                                    "(84.0% ATK+168.0% Elemental Mastery)×2",
                                    "(89.04% ATK+178.08% Elemental Mastery)×2",
                                    "(94.08% ATK+188.16% Elemental Mastery)×2",
                                    "(100.8% ATK+201.6% Elemental Mastery)×2",
                                    "(107.52% ATK+215.04% Elemental Mastery)×2",
                                    "(114.24% ATK+228.48% Elemental Mastery)×2",
                                    "(120.96% ATK+241.92% Elemental Mastery)×2",
                                    "(127.68% ATK+255.36% Elemental Mastery)×2",
                                    "(134.4% ATK+268.8% Elemental Mastery)×2",
                                    "(142.8% ATK+285.6% Elemental Mastery)×2",
                                    "(151.2% ATK+302.4% Elemental Mastery)×2",
                                    "(159.6% ATK+319.2% Elemental Mastery)×2"
                                ]
                            },
                            {
                                "Desc": "3-Mirror Projection Attack DMG",
                                "ParamLevelList": [
                                    "(67.2% ATK+134.4% Elemental Mastery)×3",
                                    "(72.24% ATK+144.48% Elemental Mastery)×3",
                                    "(77.28% ATK+154.56% Elemental Mastery)×3",
                                    "(84.0% ATK+168.0% Elemental Mastery)×3",
                                    "(89.04% ATK+178.08% Elemental Mastery)×3",
                                    "(94.08% ATK+188.16% Elemental Mastery)×3",
                                    "(100.8% ATK+201.6% Elemental Mastery)×3",
                                    "(107.52% ATK+215.04% Elemental Mastery)×3",
                                    "(114.24% ATK+228.48% Elemental Mastery)×3",
                                    "(120.96% ATK+241.92% Elemental Mastery)×3",
                                    "(127.68% ATK+255.36% Elemental Mastery)×3",
                                    "(134.4% ATK+268.8% Elemental Mastery)×3",
                                    "(142.8% ATK+285.6% Elemental Mastery)×3",
                                    "(151.2% ATK+302.4% Elemental Mastery)×3",
                                    "(159.6% ATK+319.2% Elemental Mastery)×3"
                                ]
                            },
                            {
                                "Desc": "Chisel-Light Mirror Removal Interval",
                                "ParamLevelList": [
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s",
                                    "4.0s"
                                ]
                            },
                            {
                                "Desc": "CD",
                                "ParamLevelList": [
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "Particular Field: Fetters of Phenomena",
                        "Desc": "Creates a Particular Binding Field and deals multiple instances of <color style='color:#99FF88;'>AoE Dendro DMG</color>.<br>If Chisel-Light Mirrors exist when this ability is unleashed, all such Mirrors will be consumed and increase the number of DMG instances dealt.<br>2s after this ability is unleashed, if 0/1/2/3 Mirrors were consumed, Alhaitham will generate 3/2/1/0 new Mirrors in turn.<br><br><i>\"If a researcher makes wisdom their goal, then they should be prepared to make an enemy of every word they read. Only then can they avoid bias.\"</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Alhatham_01",
                        "ParamDesc": [
                            {
                                "Desc": "Single-Instance DMG",
                                "ParamLevelList": [
                                    "121.6% ATK+97.28% Elemental Mastery",
                                    "130.72% ATK+104.576% Elemental Mastery",
                                    "139.84% ATK+111.872% Elemental Mastery",
                                    "152.0% ATK+121.6% Elemental Mastery",
                                    "161.12% ATK+128.896% Elemental Mastery",
                                    "170.24% ATK+136.192% Elemental Mastery",
                                    "182.4% ATK+145.92% Elemental Mastery",
                                    "194.56% ATK+155.648% Elemental Mastery",
                                    "206.72% ATK+165.376% Elemental Mastery",
                                    "218.88% ATK+175.104% Elemental Mastery",
                                    "231.04% ATK+184.832% Elemental Mastery",
                                    "243.2% ATK+194.56% Elemental Mastery",
                                    "258.4% ATK+206.72% Elemental Mastery",
                                    "273.6% ATK+218.88% Elemental Mastery",
                                    "288.8% ATK+231.04% Elemental Mastery"
                                ]
                            },
                            {
                                "Desc": "Basic Attack Instances",
                                "ParamLevelList": [
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0",
                                    "4.0"
                                ]
                            },
                            {
                                "Desc": "1-Mirror Attack Instances",
                                "ParamLevelList": [
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0",
                                    "6.0"
                                ]
                            },
                            {
                                "Desc": "2-Mirror Attack Instances",
                                "ParamLevelList": [
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0",
                                    "8.0"
                                ]
                            },
                            {
                                "Desc": "3-Mirror Attack Instances",
                                "ParamLevelList": [
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0",
                                    "10.0"
                                ]
                            },
                            {
                                "Desc": "CD",
                                "ParamLevelList": [
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s",
                                    "18.0s"
                                ]
                            },
                            {
                                "Desc": "Energy Cost",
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
                        "Name": "Four-Causal Correction",
                        "Desc": "When Alhaitham's Charged or Plunging Attacks hit opponents, they will generate 1 Chisel-Light Mirror. This effect can be triggered once every 12s.",
                        "Icon": "UI_Talent_S_Alhatham_05"
                    },
                    {
                        "Name": "Mysteries Laid Bare",
                        "Desc": "Each point of Alhaitham's Elemental Mastery will increase the DMG dealt by Projection Attacks and <color style='color:#FFD780;'>Particular Field: Fetters of Phenomena</color> by 0.1%.<br>The DMG of both aforementioned abilities can be increased by a maximum of 100% this way.",
                        "Icon": "UI_Talent_S_Alhatham_06"
                    },
                    {
                        "Name": "Law of Reductive Overdetermination",
                        "Desc": "When Alhaitham crafts Weapon Ascension Materials, he has a 10% chance to receive double the product.",
                        "Icon": "UI_Talent_S_Alhatham_07"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "Intuition",
                        "Desc": "When a Projection Attack hits an opponent, <color style='color:#FFD780;'>Universality: An Elaboration on Form</color>'s CD is decreased by 1.2s. This effect can be triggered once every 1s.",
                        "Icon": "UI_Talent_S_Alhatham_02"
                    },
                    {
                        "Level": 2,
                        "Name": "Debate",
                        "Desc": "When Alhaitham generates a Chisel-Light Mirror, his Elemental Mastery will be increased by 50 for 8 seconds, max 4 stacks. Each stack's duration is counted independently. This effect can be triggered even when the maximum number of Chisel-Light Mirrors has been reached.",
                        "Icon": "UI_Talent_S_Alhatham_01"
                    },
                    {
                        "Level": 3,
                        "Name": "Negation",
                        "Desc": "Increases the Level of <color style='color:#FFD780;'>Universality: An Elaboration on Form</color> by 3.<br>Maximum upgrade level is 15.",
                        "Icon": "UI_Talent_U_Alhatham_01"
                    },
                    {
                        "Level": 4,
                        "Name": "Elucidation",
                        "Desc": "When <color style='color:#FFD780;'>Particular Field: Fetters of Phenomena</color> is unleashed, the following effects will become active based on the number of Chisel-Light Mirrors consumed and created this time around:<br> · Each Mirror consumed will increase the Elemental Mastery of all other nearby party members by 30 for 15s.<br> · Each Mirror generated will grant Alhaitham a 10% <color style='color:#99FF88;'>Dendro DMG Bonus</color> for 15s.<br><br>The pre-existing duration of the aforementioned effects will be cleared if you use Particular Field: Fetters of Phenomena again while they are in effect.",
                        "Icon": "UI_Talent_S_Alhatham_03"
                    },
                    {
                        "Level": 5,
                        "Name": "Sagacity",
                        "Desc": "Increases the Level of <color style='color:#FFD780;'>Particular Field: Fetters of Phenomena</color> by 3.<br>Maximum upgrade level is 15.",
                        "Icon": "UI_Talent_U_Alhatham_02"
                    },
                    {
                        "Level": 6,
                        "Name": "Structuration",
                        "Desc": "Alhaitham gains the following effects:<br> ·  2 seconds after <color style='color:#FFD780;'>Particular Field: Fetters of Phenomena</color> is unleashed, he will generate 3 Chisel-Light Mirrors regardless of the number of mirrors consumed.<br> ·  If Alhaitham generates Chisel-Light Mirrors when their numbers have already maxed out, his CRIT Rate and CRIT DMG will increase by 10% and 70% respectively for 6s. If this effect is triggered again during its initial duration, the duration remaining will be increased by 6s.",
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