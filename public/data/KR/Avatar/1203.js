// Auto Generated

var _avatarskill_ = {
    "120301": {
        "Pre": {
            "Name": "흑연의 가시",
            "MaxLevel": 9,
            "Type": "일반 공격",
            "Tag": "단일 공격",
            "Desc": "지정한 단일 적에게 나찰 공격력의 @<b>#1[p]</b>#만큼 허수 속성 피해를 준다",
            "Params": [
                [
                    0.5
                ],
                [
                    0.6
                ],
                [
                    0.7
                ],
                [
                    0.8
                ],
                [
                    0.9
                ],
                [
                    1.0
                ],
                [
                    1.1
                ],
                [
                    1.2
                ],
                [
                    1.3
                ]
            ],
            "BP": 1,
            "SPAdd": 20.0,
            "AttackType": "Normal",
            "Stance": [
                1.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_Normal"
        }
    },
    "120302": {
        "Pre": {
            "Name": "백화의 기원",
            "MaxLevel": 15,
            "Type": "전투 스킬",
            "Tag": "회복",
            "Desc": "전투 스킬 발동 후 지정한 단일 아군의 HP를 즉시 나찰 공격력의 @<b>#1[p]</b>#+@<b>#2[f]</b>#만큼 회복시키고, 나찰은 [백화의 순간]을 1스택 획득한다.<br>임의의 단일 아군의 현재 HP 백분율이 <b>#3[p]</b> 이하가 되면, 나찰은 즉시 해당 아군에게 전투 스킬과 동일한 효과를 1회 발동한다. 해당 효과 발동 시 전투 스킬 포인트를 소모하지 않고, <b>#4[f]</b>턴 후 다시 발동할 수 있다",
            "Params": [
                [
                    0.4,
                    200.0,
                    0.5,
                    2.0
                ],
                [
                    0.425,
                    320.0,
                    0.5,
                    2.0
                ],
                [
                    0.45,
                    410.0,
                    0.5,
                    2.0
                ],
                [
                    0.475,
                    500.0,
                    0.5,
                    2.0
                ],
                [
                    0.5,
                    560.0,
                    0.5,
                    2.0
                ],
                [
                    0.52,
                    620.0,
                    0.5,
                    2.0
                ],
                [
                    0.54,
                    665.0,
                    0.5,
                    2.0
                ],
                [
                    0.56,
                    710.0,
                    0.5,
                    2.0
                ],
                [
                    0.58,
                    755.0,
                    0.5,
                    2.0
                ],
                [
                    0.6,
                    800.0,
                    0.5,
                    2.0
                ],
                [
                    0.62,
                    845.0,
                    0.5,
                    2.0
                ],
                [
                    0.64,
                    890.0,
                    0.5,
                    2.0
                ],
                [
                    0.66,
                    935.0,
                    0.5,
                    2.0
                ],
                [
                    0.68,
                    980.0,
                    0.5,
                    2.0
                ],
                [
                    0.7,
                    1025.0,
                    0.5,
                    2.0
                ]
            ],
            "BP": -1,
            "SPAdd": 30.0,
            "AttackType": "BPSkill",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_BP"
        }
    },
    "120303": {
        "Pre": {
            "Name": "망자의 숙원",
            "MaxLevel": 15,
            "Type": "필살기",
            "Tag": "범위 공격",
            "Desc": "모든 적의 <u>버프 효과</u>를 <b>#2[f]</b>개 해제하고, 모든 적에게 나찰 공격력의 @<b>#1[p]</b>#만큼 허수 속성 피해를 준다. 동시에 나찰은 [백화의 순간]을 1스택 획득한다<br><br>@<b>버프 효과</b>#<br>전투에 버프 효과가 있는 모든 지속 상태. 특별 안내가 없다면 해제 가능하다",
            "Params": [
                [
                    1.2,
                    1.0
                ],
                [
                    1.28,
                    1.0
                ],
                [
                    1.36,
                    1.0
                ],
                [
                    1.44,
                    1.0
                ],
                [
                    1.52,
                    1.0
                ],
                [
                    1.6,
                    1.0
                ],
                [
                    1.7,
                    1.0
                ],
                [
                    1.8,
                    1.0
                ],
                [
                    1.9,
                    1.0
                ],
                [
                    2.0,
                    1.0
                ],
                [
                    2.08,
                    1.0
                ],
                [
                    2.16,
                    1.0
                ],
                [
                    2.24,
                    1.0
                ],
                [
                    2.32,
                    1.0
                ],
                [
                    2.4,
                    1.0
                ]
            ],
            "BP": 0,
            "SPAdd": 5.0,
            "SPNeed": 100.0,
            "AttackType": "Ultra",
            "Stance": [
                0.0,
                2.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_Ultra"
        }
    },
    "120304": {
        "Pre": {
            "Name": "생명의 윤회",
            "MaxLevel": 15,
            "Type": "특성",
            "Tag": "회복",
            "Desc": "[백화의 순간]이 <b>#1[f]</b>스택이 되면 나찰은 모든 [백화의 순간]을 소모해 결계를 펼친다.<br>결계에 있는 임의의 적이 피격되면 공격을 발동한 아군은 즉시 나찰 공격력 @<b>#2[p]</b>#+@<b>#4[f]</b>#만큼의 HP를 회복한다.<br>결계 효과 지속 시간: <b>#3[f]</b>턴. 나찰이 <u>전투 불능 상태</u>에 빠지면 결계도 해제된다<br><br>@<b>전투 불능 상태</b>#<br>아군의 현재 HP가 소모되어 0이 됐을 시 진입하는 특수한 상태. 해당 상태에 있으면 목표는 전투를 계속할 수 없다",
            "Params": [
                [
                    2.0,
                    0.12,
                    2.0,
                    60.0
                ],
                [
                    2.0,
                    0.1275,
                    2.0,
                    96.0
                ],
                [
                    2.0,
                    0.135,
                    2.0,
                    123.0
                ],
                [
                    2.0,
                    0.1425,
                    2.0,
                    150.0
                ],
                [
                    2.0,
                    0.15,
                    2.0,
                    168.0
                ],
                [
                    2.0,
                    0.156,
                    2.0,
                    186.0
                ],
                [
                    2.0,
                    0.162,
                    2.0,
                    199.5
                ],
                [
                    2.0,
                    0.168,
                    2.0,
                    213.0
                ],
                [
                    2.0,
                    0.174,
                    2.0,
                    226.5
                ],
                [
                    2.0,
                    0.18,
                    2.0,
                    240.0
                ],
                [
                    2.0,
                    0.186,
                    2.0,
                    253.5
                ],
                [
                    2.0,
                    0.192,
                    2.0,
                    267.0
                ],
                [
                    2.0,
                    0.198,
                    2.0,
                    280.5
                ],
                [
                    2.0,
                    0.204,
                    2.0,
                    294.0
                ],
                [
                    2.0,
                    0.21,
                    2.0,
                    307.5
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_Passive"
        }
    },
    "120306": {
        "Pre": {
            "Name": "공격",
            "MaxLevel": 1,
            "Type": "",
            "Tag": "",
            "Desc": "적을 공격하며, 전투 진입 후 적에게 대응하는 속성의 강인성을 소모시킨다",
            "Params": [
                []
            ],
            "BP": 0,
            "SPAdd": 0,
            "AttackType": "MazeNormal",
            "Stance": [
                1.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_Normal"
        }
    },
    "120307": {
        "Pre": {
            "Name": "우인의 연민",
            "MaxLevel": 1,
            "Type": "비술",
            "Tag": "회복",
            "Desc": "비술 발동 후 다음 전투 시작 시 특성을 바로 발동한다",
            "Params": [
                []
            ],
            "BP": 0,
            "SPAdd": 0,
            "AttackType": "Maze",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1203_Maze"
        }
    }
}

var _avatarskilltree_ = {
    "1203": {
        "Pre": {
            "Add": {
                "AttackAddedRatio": 0.28,
                "HPAddedRatio": 0.18,
                "DefenceAddedRatio": 0.125
            },
            "Tree1": {
                "Name": "침지 소생",
                "Desc": "전투 스킬 효과 발동 시 지정한 단일 아군의 디버프 효과를 <b><color style='color:#f29e38'>1.0</color></b>개 해제한다",
                "Icon": "SkillIcon_1203_SkillTree1"
            },
            "Tree2": {
                "Name": "쇄신의 몸",
                "Desc": "결계 안에 있는 임의의 적이 아군에게 피격되면 공격자가 아닌 아군도 나찰 공격력의 <b><color style='color:#f29e38'>7.0%</color></b>+<b><color style='color:#f29e38'>93.0</color></b>만큼 HP를 회복한다",
                "Icon": "SkillIcon_1203_SkillTree2"
            },
            "Tree3": {
                "Name": "유곡을 걷다",
                "Desc": "제어류 디버프 상태 저항 확률이 <b><color style='color:#f29e38'>70.0%</color></b> 증가한다",
                "Icon": "SkillIcon_1203_SkillTree3"
            }
        }
    }
}

var _avatarrank_ = {
    "120301": {
        "Pre": {
            "Rank": 1,
            "Name": "생자 정화",
            "Desc": "결계 효과 발동 시 모든 아군의 공격력이 <b><color style='color:#f29e38'>20.0%</color></b> 증가한다",
            "Icon": "SkillIcon_1203_Rank1"
        }
    },
    "120302": {
        "Pre": {
            "Rank": 2,
            "Name": "정토의 선물",
            "Desc": "전투 스킬 효과 발동 시 지정한 아군의 현재 HP 백분율이 <b><color style='color:#f29e38'>50%</color></b> 미만일 경우 나찰이 제공하는 치유량이 <b><color style='color:#f29e38'>30.0%</color></b> 증가하고, 현재 HP 백분율이 <b><color style='color:#f29e38'>50%</color></b> 이상일 경우, 나찰 공격력의 <b><color style='color:#f29e38'>18.0%</color></b>+<b><color style='color:#f29e38'>240.0</color></b>만큼 피해를 막아낼 수 있는 실드를 제공한다. 실드 지속 시간: <b><color style='color:#f29e38'>2.0</color></b>턴",
            "Icon": "SkillIcon_1203_Rank2"
        }
    },
    "120303": {
        "Pre": {
            "Rank": 3,
            "Name": "우인의 모색",
            "Desc": "전투 스킬 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 일반 공격 레벨+1, 최대 Lv.<b><color style='color:#f29e38'>10</color></b>",
            "Icon": "SkillIcon_1203_BP"
        }
    },
    "120304": {
        "Pre": {
            "Rank": 4,
            "Name": "가시관의 심판",
            "Desc": "결계 효과 발동 시 적은 허약 상태에 빠지고, 가하는 피해가 <b><color style='color:#f29e38'>12.0%</color></b> 감소한다",
            "Icon": "SkillIcon_1203_Rank4"
        }
    },
    "120305": {
        "Pre": {
            "Rank": 5,
            "Name": "수난의 흔적",
            "Desc": "필살기 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 특성 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>",
            "Icon": "SkillIcon_1203_Ultra"
        }
    },
    "120306": {
        "Pre": {
            "Rank": 6,
            "Name": "모두가 먼지로 돌아가리",
            "Desc": "필살기 발동 시 <b><color style='color:#f29e38'>100.0%</color></b>의 고정 확률로 모든 적의 모든 속성 저항이 <b><color style='color:#f29e38'>20.0%</color></b> 감소한다. 지속 시간: <b><color style='color:#f29e38'>2.0</color></b>턴",
            "Icon": "SkillIcon_1203_Rank6"
        }
    }
}

var _story_ = {
    "1203": [
        {
            "_id": 1,
            "Story": "An elegant and handsome blond young man who carries a giant coffin on his back.<br>As an intergalactic merchant, he was unfortunately caught in the Xianzhou Luofu's Stellaron crisis.<br>And that is how he found his mastery of medicine to come in handy."
        },
        {
            "_id": 2,
            "Story": "<i>\"What's your occupation?\"<br>\"Traveling merchant.\"<br>\"What is the purpose of your entry?\"<br>\"Commercial business.\"<br>\"Do you vow not to violate the laws and regulations of the Xianzhou Alliance, to conduct business activities in accordance with the law, and not to conduct activities outside the scope of the visa permit?\"<br>\"Of course. I will follow the law.\"<br>\"Do you vow not to conduct any illegal research related to immortality?\"<br>\"I... promise.\"<br>\"Great, please sign here.\"<br><br>\"Mr. Luocha, welcome to the Xianzhou Luofu.\"</i>"
        },
        {
            "_id": 3,
            "Story": "<i>\"Hey, do you still remember that guy? Came here often, carries a huge box...\"<br>\"You mean Luocha?\"<br>\"Yeah, Luocha... He's an Outworlder, right? But from the way he works and speaks, he feels like those older Xianzhou natives. Has he lived here for long? But then again, he had kept his unique and exotic fashion style...\"<br>\"Who knows? Maybe it's because his blond hair doesn't match the clothing of Xianzhou.\"</i><br><br>He would sometimes think of home.<br>The devils, the church, the insanity... None of those are good memories.<br>People would clamber to high places in groups just so they could witness their city's demise.<br>If everything were to end, then there shall be at least one witness.<br><br><i>\"Why do you still wear the clothes of your home world?\"</i> Someone asked.<br><i>\"It reminds me of the path I must keep treading. That is all,\"</i> Luocha answered."
        },
        {
            "_id": 4,
            "Story": "The people of Xianzhou do not recognize coffins.<br>Each time Luocha emerged on the streets with the coffin, curious gaze followed.<br>If someone were to ask him, <i>\"What exactly is this?\"</i><br>Luocha will answer, vaguely, <i>\"This is the tool of my trade.\"</i><br><br><i>\"Tool of my trade... I hope I didn't offend you,\"</i> Luocha stood in a pavillion in the Exalting Sanctum, murmuring to himself, <i>\"But then again, our relationship does count as a business relationship, doesn't it?\"</i><br><br>The coffin responded with silence."
        },
        {
            "_id": 5,
            "Story": "Luocha carried the coffin on his back and headed into the distance.<br>The coffin made no sound. It did not protest and had no right to protest.<br><i>\"When you keep silent, you are free.\"</i><br><br>The curtains closed, and he left the guilt behind.<br>Guilt is just another weapon to be controlled, a lie one tells themselves to believe they will one day obtain a correct answer.<br><i>\"What's so different about you? Is your pain more valuable and more moving than other people's?\"</i><br><br><i>\"Go to the Xianzhou,\"</i> the one who gave him the coffin said, <i>\"Don't forget your promise.\"</i><br><i>\"Never.\"</i><br><br>Luocha promised, but silently made another vow."
        }
    ]
}

var _voice_ = {
    "1203": [
        {
            "Title": "First Meeting",
            "Voice": "I'm a traveling merchant, merely passing through. The name's Luocha."
        },
        {
            "Title": "Greeting",
            "Voice": "We got up early to press on with our journey. Did you sleep well last night?"
        },
        {
            "Title": "Parting",
            "Voice": "Have an early rest. I'll keep watch here."
        },
        {
            "Title": "About Myself: Art of Healing",
            "Voice": "I have no one to rely on as a traveling merchant. There is at least some security when I have some ways of saving myself."
        },
        {
            "Title": "Chat: The Coffin",
            "Voice": "The coffin draws attention. As a traveling merchant, it helped me a lot. Everyone is curious about the coffin, so they come up to ask me about it. As I answer them, the business is done."
        },
        {
            "Title": "Hobbies",
            "Voice": "There are always differences between what I hear about a place and seeing it with my own eyes. Finding out the differences between these perceptions is my joy."
        },
        {
            "Title": "Annoyances",
            "Voice": "When in a difficult situation, it's not so important to maintain who you truly are, but to find the suitable role to play... Ah, that's just my own experience."
        },
        {
            "Title": "Something to Share",
            "Voice": "The meaning of a flower lies in the duration of its bloom, and not in its petals, aroma, or the seeds it leaves behind."
        },
        {
            "Title": "Knowledge",
            "Voice": "I have long heard that the Xianzhou can preserve their beauty, and have found that to be true. However, they keep this secret by hiding in a corner of the galaxy, like sitting on a mountain of wealth without spending it... What a shame."
        },
        {
            "Title": "About Jing Yuan",
            "Voice": "Not only is the general an expert in perceiving people's intentions, but he is also a master of the arts of concealment and showmanship. When he decides to \"show\" something, it's time to be careful."
        },
        {
            "Title": "About Yanqing",
            "Voice": "Oh, you mean the young boy? The one who's always by the general? I don't know anything about him..."
        },
        {
            "Title": "About Yukong",
            "Voice": "Unlike her, very few can realize that they are nothing but a tiny mustard seed in this vast galaxy... She is worthy of my respect."
        },
        {
            "Title": "About Tingyun",
            "Voice": "It's hard to forget anything Tingyun says. The foxians' talent with words should be utilized to its maximum potential, no?"
        },
        {
            "Title": "About Sushang",
            "Voice": "She's kind and always willing to help. She invited me to \"tea and storytelling\" the next time I'm on the Xianzhou. I'm not so sure about the storytelling — sounds time-consuming."
        },
        {
            "Title": "About Jingliu",
            "Voice": "That sword she holds in her heart has long since split heaven and earth... but having harnessed that kind of power, she is no longer a mere master of the sword."
        },
        {
            "Title": "Eidolon Activation",
            "Voice": "Nothing is truly new in the universe, but thanks to you, I now see things in a new way."
        },
        {
            "Title": "Character Ascension",
            "Voice": "It takes time and patience for a seed to grow."
        },
        {
            "Title": "Max Level Reached",
            "Voice": "The passage of our lives is a brief affair, but it brings more joy than the immortality of the Aeons."
        },
        {
            "Title": "Trace Activation",
            "Voice": "What happened in the past is destined to return — I won't stand still to delay this encounter."
        },
        {
            "Title": "Added to Team With Sushang",
            "Voice": "I am not well-versed in the art of combat. I leave this to you, Miss Sushang."
        },
        {
            "Title": "Added to Team With Jing Yuan",
            "Voice": "Would you prefer me to reveal or conceal, General?"
        },
        {
            "Title": "Added to Team With Jingliu",
            "Voice": "An enemy worthy of your attention is a formidable enemy."
        },
        {
            "Title": "Added to Team With Dan Heng",
            "Voice": "Yet another journey with you."
        },
        {
            "Title": "Added to Team With Dan Heng • Imbibitor Lunae",
            "Voice": "Yet another journey with you, Imbibitor Lunae."
        },
        {
            "Title": "Added to Team With Blade",
            "Voice": "Shame. I can't give you the burial that you seek."
        },
        {
            "Title": "Battle Begins: Weakness Break",
            "Voice": "Time to settle your accounts."
        },
        {
            "Title": "Battle Begins: Danger Alert",
            "Voice": "Don't get complacent."
        },
        {
            "Title": "Turn Begins 1",
            "Voice": "Pity. You chose the wrong enemy."
        },
        {
            "Title": "Turn Begins 2",
            "Voice": "Allow me to see you off."
        },
        {
            "Title": "Turn Idling",
            "Voice": "What is it we're waiting for?"
        },
        {
            "Title": "Basic ATK",
            "Voice": "Hmph."
        },
        {
            "Title": "Skill 1",
            "Voice": "Abyss Flower, bloom."
        },
        {
            "Title": "Skill 2",
            "Voice": "Receive divinity!"
        },
        {
            "Title": "Hit by Light Attack",
            "Voice": "Nothing major."
        },
        {
            "Title": "Hit by Heavy Attack",
            "Voice": "I underestimated you."
        },
        {
            "Title": "Ultimate: Activate",
            "Voice": "Eternal sleep is not the end..."
        },
        {
            "Title": "Ultimate: Unleash",
            "Voice": "The dead will return!"
        },
        {
            "Title": "Talent",
            "Voice": "That which is seized, must be repaid!"
        },
        {
            "Title": "Downed",
            "Voice": "It cannot... come to pass..."
        },
        {
            "Title": "Return to Battle",
            "Voice": "You see? I've returned."
        },
        {
            "Title": "Health Recovery",
            "Voice": "I feel much better."
        },
        {
            "Title": "Technique",
            "Voice": "Let's wait and see."
        },
        {
            "Title": "Battle Won",
            "Voice": "A moment's excitement. Nothing more."
        },
        {
            "Title": "Treasure Opening 1",
            "Voice": "Take it, if it's to your liking."
        },
        {
            "Title": "Treasure Opening 2",
            "Voice": "The enjoyment of collecting."
        },
        {
            "Title": "Precious Treasure Opening",
            "Voice": "Quality merchandise."
        },
        {
            "Title": "Successful Puzzle-Solving 1",
            "Voice": "Hardly worth mentioning."
        },
        {
            "Title": "Successful Puzzle-Solving 2",
            "Voice": "A traveling merchant needs a knowledge of puzzles."
        },
        {
            "Title": "Enemy Target Found",
            "Voice": "Trouble ahead... Proceed. I'm with you."
        },
        {
            "Title": "Returning to Town",
            "Voice": "It's hard for a wanderer to find rest in this world."
        }
    ]
}

var _notes_ = {
    "1203": []
}

var _adiff_ = {
    "1203": {}
}