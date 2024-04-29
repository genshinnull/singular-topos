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
                        "Name": "Normal Attack: As Water Seeks Equilibrium",
                        "Desc": "<color style='color:#FFD780;'>Normal Attack</color><br>With light flourishes, Neuvillette commands the tides to unleash a maximum of 3 attacks, dealing <color style='color:#80C0FF;'>Hydro DMG</color>.<br><br><color style='color:#FFD780;'>Charged Attack Empowerment: Legal Evaluation</color><br>While charging up, Neuvillette will gather the power of water, forming it into a Seal of Arbitration. In this state, Neuvillette can move and change facing, and also absorb any Sourcewater Droplets in a certain AoE.<br>Every Droplet he absorbs will increase the formation speed of the Seal, and will heal Neuvillette.<br>When the charging is stopped, if the Symbol has yet to be formed, then a Charged Attack will be unleashed. If it has been formed, then a Charged Attack: Equitable Judgment will be unleashed.<br><br><color style='color:#FFD780;'>Charged Attack</color><br>Consumes a fixed amount of Stamina to attack opponents with a rupturing blast of water, dealing <color style='color:#80C0FF;'>AoE Hydro DMG</color>.<br><br><color style='color:#FFD780;'>Charged Attack: Equitable Judgment</color><br>Unleashes surging torrents, dealing continuous <color style='color:#80C0FF;'>AoE Hydro DMG</color> to all opponents in a straight-line area in front of him.<br>Equitable Judgment will not consume any Stamina and lasts 3s.<br>If Neuvillette's HP is above 50%, he will continuously lose HP while using this attack.<br><br><color style='color:#FFD780;'>Plunging Attack</color><br>Gathering the might of Hydro, Neuvillette plunges towards the ground from mid-air, damaging all opponents in his path. Deals <color style='color:#80C0FF;'>AoE Hydro DMG</color> upon impact with the ground.",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_A_Catalyst_MD",
                        "ParamDesc": [
                            {
                                "Desc": "1-Hit DMG",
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
                                "Desc": "2-Hit DMG",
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
                                "Desc": "3-Hit DMG",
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
                                "Desc": "Charged Attack DMG",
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
                                "Desc": "Charged Attack Stamina Cost",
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
                                "Desc": "Charged Attack: Equitable Judgment",
                                "ParamLevelList": [
                                    "7.319% Max HP",
                                    "7.914% Max HP",
                                    "8.51% Max HP",
                                    "9.361% Max HP",
                                    "9.957% Max HP",
                                    "10.638% Max HP",
                                    "11.574% Max HP",
                                    "12.51% Max HP",
                                    "13.446% Max HP",
                                    "14.467% Max HP",
                                    "15.488% Max HP",
                                    "16.509% Max HP",
                                    "17.531% Max HP",
                                    "18.552% Max HP",
                                    "19.573% Max HP"
                                ]
                            },
                            {
                                "Desc": "HP Restored",
                                "ParamLevelList": [
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet",
                                    "16.0% Max HP/Droplet"
                                ]
                            },
                            {
                                "Desc": "HP Loss",
                                "ParamLevelList": [
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s",
                                    "8.0% Max HP/0.5s"
                                ]
                            },
                            {
                                "Desc": "Plunge DMG",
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
                                "Desc": "Low/High Plunge DMG",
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
                        "Name": "O Tears, I Shall Repay",
                        "Desc": "Summons a Raging Waterfall that will deal <color style='color:#80C0FF;'>AoE Hydro DMG</color> to opponents in front of Neuvillette based on his Max HP. After hitting an opponent, this skill will generate 3 Sourcewater Droplets near that opponent.<br><br><color style='color:#FFD780;'>Arkhe: Pneuma</color><br>At certain intervals, when the Raging Waterfall descends, a Spiritbreath Thorn will descend that will pierce opponents, dealing Pneuma-aligned <color style='color:#80C0FF;'>Hydro DMG</color>.<br><br><i>\"The law can restrict all manner of crimes, but it cannot extirpate evil itself.</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_S_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "Skill DMG",
                                "ParamLevelList": [
                                    "12.864% Max HP",
                                    "13.829% Max HP",
                                    "14.794% Max HP",
                                    "16.08% Max HP",
                                    "17.045% Max HP",
                                    "18.01% Max HP",
                                    "19.296% Max HP",
                                    "20.582% Max HP",
                                    "21.869% Max HP",
                                    "23.155% Max HP",
                                    "24.442% Max HP",
                                    "25.728% Max HP",
                                    "27.336% Max HP",
                                    "28.944% Max HP",
                                    "30.552% Max HP"
                                ]
                            },
                            {
                                "Desc": "Spiritbreath Thorn DMG",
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
                                "Desc": "Spiritbreath Thorn Interval",
                                "ParamLevelList": [
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s",
                                    "10.0s"
                                ]
                            },
                            {
                                "Desc": "Sourcewater Droplet Duration",
                                "ParamLevelList": [
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s",
                                    "15.0s"
                                ]
                            },
                            {
                                "Desc": "CD",
                                "ParamLevelList": [
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s",
                                    "12.0s"
                                ]
                            }
                        ]
                    },
                    {
                        "Name": "O Tides, I Have Returned",
                        "Desc": "Unleashes waves that will deal <color style='color:#80C0FF;'>AoE Hydro DMG</color> based on Neuvillette's Max HP. After a short interval, 2 waterfalls will descend and deal <color style='color:#80C0FF;'>Hydro DMG</color> in a somewhat smaller AoE, and will generate 6 Sourcewater Droplets within an area in front.<br><br><i>\"The law is only established after its publication, and above that, the laws of nature have governed all species and eras since ancient times.</i>",
                        "Num": 1,
                        "Lock": 15.0,
                        "Icon": "Skill_E_Neuvillette_01",
                        "ParamDesc": [
                            {
                                "Desc": "Skill DMG",
                                "ParamLevelList": [
                                    "22.258% Max HP",
                                    "23.927% Max HP",
                                    "25.596% Max HP",
                                    "27.822% Max HP",
                                    "29.492% Max HP",
                                    "31.161% Max HP",
                                    "33.387% Max HP",
                                    "35.612% Max HP",
                                    "37.838% Max HP",
                                    "40.064% Max HP",
                                    "42.29% Max HP",
                                    "44.516% Max HP",
                                    "47.298% Max HP",
                                    "50.08% Max HP",
                                    "52.862% Max HP"
                                ]
                            },
                            {
                                "Desc": "Waterfall DMG",
                                "ParamLevelList": [
                                    "9.105% Max HP",
                                    "9.788% Max HP",
                                    "10.471% Max HP",
                                    "11.382% Max HP",
                                    "12.065% Max HP",
                                    "12.748% Max HP",
                                    "13.658% Max HP",
                                    "14.569% Max HP",
                                    "15.479% Max HP",
                                    "16.39% Max HP",
                                    "17.3% Max HP",
                                    "18.211% Max HP",
                                    "19.349% Max HP",
                                    "20.487% Max HP",
                                    "21.625% Max HP"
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
                        "Name": "Heir to the Ancient Sea's Authority",
                        "Desc": "When a party member triggers a Vaporize, Frozen, Electro-Charged, Bloom, Hydro Swirl, or a Hydro Crystallize reaction on opponents, 1 stack of Past Draconic Glories will be granted to Neuvillette for 30s. Max 3 stacks. Past Draconic Glories causes Charged Attack: Equitable Judgment to deal 110%/125%/160% of its original DMG.<br>The stacks of Past Draconic Glories created by each kind of Elemental Reaction exist independently.",
                        "Icon": "UI_Talent_S_Neuvillette_05"
                    },
                    {
                        "Name": "Discipline of the Supreme Arbitration",
                        "Desc": "For each 1% of Neuvillette's current HP greater than 30% of Max HP, he will gain 0.6% <color style='color:#80C0FF;'>Hydro DMG Bonus</color>. A maximum bonus of 30% can be obtained this way.",
                        "Icon": "UI_Talent_S_Neuvillette_06"
                    },
                    {
                        "Name": "Gather Like the Tide",
                        "Desc": "Increases underwater Sprint SPD for your own party members by 15%.<br>Not stackable with Passive Talents that provide the exact same effects.",
                        "Icon": "UI_Talent_S_Neuvillette_07"
                    }
                ],
                "Constellations": [
                    {
                        "Level": 1,
                        "Name": "Venerable Institution",
                        "Desc": "When Neuvillette takes the field, he will obtain 1 stack of Past Draconic Glories from the Passive Talent \"Heir to the Ancient Sea's Authority.\" You must first unlock the Passive Talent \"Heir to the Ancient Sea's Authority.\"<br>Additionally, his interruption resistance will be increased while using the Charged Attack Empowerment: Legal Evaluation and the Charged Attack: Equitable Judgment.",
                        "Icon": "UI_Talent_S_Neuvillette_01"
                    },
                    {
                        "Level": 2,
                        "Name": "Juridical Exhortation",
                        "Desc": "The Passive Talent \"Heir to the Ancient Sea's Authority\" will be enhanced: Each stack of Past Draconic Glories will increase the CRIT DMG of Charged Attack: Equitable Judgment by 14%. The maximum increase that can be achieved this way is 42%.<br>You must first unlock the Passive Talent \"Heir to the Ancient Sea's Authority.\"",
                        "Icon": "UI_Talent_S_Neuvillette_02"
                    },
                    {
                        "Level": 3,
                        "Name": "Ancient Postulation",
                        "Desc": "Increases the Level of <color style='color:#FFD780;'>Normal Attack: As Water Seeks Equilibrium</color> by 3.<br>Maximum upgrade level is 15.",
                        "Icon": "UI_Talent_U_Neuvillette_01"
                    },
                    {
                        "Level": 4,
                        "Name": "Crown of Commiseration",
                        "Desc": "When Neuvillette is on the field and is healed, 1 Sourcewater Droplet will be generated. This effect can occur once every 4s.",
                        "Icon": "UI_Talent_S_Neuvillette_03"
                    },
                    {
                        "Level": 5,
                        "Name": "Axiomatic Judgment",
                        "Desc": "Increases the Level of <color style='color:#FFD780;'>O Tides, I Have Returned</color> by 3.<br>Maximum upgrade level is 15.",
                        "Icon": "UI_Talent_U_Neuvillette_02"
                    },
                    {
                        "Level": 6,
                        "Name": "Wrathful Recompense",
                        "Desc": "When using Charged Attack: Equitable Judgment, Neuvillette can absorb nearby Sourcewater Droplets in an AoE. Each absorbed Droplet will increase the duration of Charged Attack: Equitable Judgment by 1s.<br>Additionally, when Equitable Judgment hits opponents, it will fire off 2 additional currents every 2s, each of which will deal 10% of Neuvillette's Max HP as <color style='color:#80C0FF;'>Hydro DMG</color>. DMG dealt this way will count as DMG dealt by Equitable Judgment.",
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