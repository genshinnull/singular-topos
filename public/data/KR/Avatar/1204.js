// Auto Generated

var _avatarskill_ = {
    "120401": {
        "Pre": {
            "Name": "전광석화",
            "MaxLevel": 9,
            "Type": "일반 공격",
            "Tag": "단일 공격",
            "Desc": "지정된 단일 적에게 경원 공격력 @<b>#1[p]</b>#만큼의 번개 속성 피해를 가한다",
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
            "Icon": "SkillIcon_1204_Normal"
        }
    },
    "120402": {
        "Pre": {
            "Name": "고공을 가르는 뇌전",
            "MaxLevel": 15,
            "Type": "전투 스킬",
            "Tag": "범위 공격",
            "Desc": "모든 적에게 경원 공격력 @<b>#1[p]</b>#만큼의 번개 속성 피해를 가하고, 다음 턴 [신군]의 공격 단수가 <b>#2[f]</b>단 증가한다",
            "Params": [
                [
                    0.5,
                    2.0
                ],
                [
                    0.55,
                    2.0
                ],
                [
                    0.6,
                    2.0
                ],
                [
                    0.65,
                    2.0
                ],
                [
                    0.7,
                    2.0
                ],
                [
                    0.75,
                    2.0
                ],
                [
                    0.8125,
                    2.0
                ],
                [
                    0.875,
                    2.0
                ],
                [
                    0.9375,
                    2.0
                ],
                [
                    1.0,
                    2.0
                ],
                [
                    1.05,
                    2.0
                ],
                [
                    1.1,
                    2.0
                ],
                [
                    1.15,
                    2.0
                ],
                [
                    1.2,
                    2.0
                ],
                [
                    1.25,
                    2.0
                ]
            ],
            "BP": -1,
            "SPAdd": 30.0,
            "AttackType": "BPSkill",
            "Stance": [
                0.0,
                1.0,
                0.0
            ],
            "Icon": "SkillIcon_1204_BP"
        }
    },
    "120403": {
        "Pre": {
            "Name": "내가 곧 빛이니",
            "MaxLevel": 15,
            "Type": "필살기",
            "Tag": "범위 공격",
            "Desc": "모든 적에게 경원 공격력 @<b>#1[p]</b>#만큼의 번개 속성 피해를 가하고, 다음 턴 [신군]의 공격 단수가 <b>#2[f]</b>단 증가한다",
            "Params": [
                [
                    1.2,
                    3.0
                ],
                [
                    1.28,
                    3.0
                ],
                [
                    1.36,
                    3.0
                ],
                [
                    1.44,
                    3.0
                ],
                [
                    1.52,
                    3.0
                ],
                [
                    1.6,
                    3.0
                ],
                [
                    1.7,
                    3.0
                ],
                [
                    1.8,
                    3.0
                ],
                [
                    1.9,
                    3.0
                ],
                [
                    2.0,
                    3.0
                ],
                [
                    2.08,
                    3.0
                ],
                [
                    2.16,
                    3.0
                ],
                [
                    2.24,
                    3.0
                ],
                [
                    2.32,
                    3.0
                ],
                [
                    2.4,
                    3.0
                ]
            ],
            "BP": 0,
            "SPAdd": 5.0,
            "SPNeed": 130.0,
            "AttackType": "Ultra",
            "Stance": [
                0.0,
                2.0,
                0.0
            ],
            "Icon": "SkillIcon_1204_Ultra"
        }
    },
    "120404": {
        "Pre": {
            "Name": "퇴마의 형신",
            "MaxLevel": 15,
            "Type": "특성",
            "Tag": "바운스",
            "Desc": "전투 시작 시 [신군]을 소환한다. [신군]은 기본 상태에서 속도 <b>#1[f]</b>pt 및 공격 단수 <b>#4[f]</b>단을 보유하며, 행동 시 <u>추가 공격</u>을 발동한다. 공격 단수마다 임의의 단일 적에게 경원 공격력 @<b>#2[p]</b>#만큼의 번개 속성 피해를 주고, 인접한 목표에게 주목표 <b>#5[p]</b>만큼의 번개 속성 피해를 가한다.<br>[신군]은 최대 <b>#6[f]</b>단의 공격 단수를 누적할 수 있으며 공격 단수가 1단 증가할 때마다 속도가 <b>#3[f]</b>pt 증가하고, 행동 종료 후 속도와 공격 단수가 기본 상태로 회복된다.<br>경원이 <u>전투 불능 상태</u>에 빠지면 [신군]은 사라진다.<br>경원이 <u>제어류 디버프 상태</u>에 빠지면 [신군]도 행동할 수 없다<br><br>@<b>추가 공격</b>#<br>조건을 만족하면 자동으로 발동되는 효과. 목표에게 추가로 공격을 1회 발동한다<br><br>@<b>전투 불능 상태</b>#<br>아군의 현재 HP가 소모되어 0이 됐을 시 진입하는 특수한 상태. 해당 상태에 있으면 목표는 전투를 계속할 수 없다<br><br>@<b>제어류 디버프 상태</b>#<br>빙결, 얽힘, 속박, 지배, 노발대발, 강렬한 진탕, 이몽",
            "Params": [
                [
                    60.0,
                    0.33,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.363,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.396,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.429,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.462,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.495,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.53625,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.5775,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.61875,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.66,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.693,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.726,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.759,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.792,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ],
                [
                    60.0,
                    0.825,
                    10.0,
                    3.0,
                    0.25,
                    10.0
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.5,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1204_Passive"
        }
    },
    "120406": {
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
            "Icon": "SkillIcon_1204_Normal"
        }
    },
    "120407": {
        "Pre": {
            "Name": "위령 소환",
            "MaxLevel": 1,
            "Type": "비술",
            "Tag": "강화",
            "Desc": "비술을 발동하면 다음 전투 시작 시 [신군]의 첫 번째 턴 공격 단수가 <b>#1[f]</b>단 증가한다",
            "Params": [
                [
                    3.0
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "AttackType": "Maze",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1204_Maze"
        }
    }
}

var _avatarskilltree_ = {
    "1204": {
        "Pre": {
            "Add": {
                "AttackAddedRatio": 0.28,
                "CriticalChanceBase": 0.12,
                "DefenceAddedRatio": 0.125
            },
            "Tree1": {
                "Name": "적진 격파",
                "Desc": "다음 턴에서 [신군]의 공격 단수가 <b><color style='color:#f29e38'>6.0</color></b>단 이상일 경우, 신군의 치명타 피해가 <b><color style='color:#f29e38'>25.0%</color></b> 증가한다",
                "Icon": "SkillIcon_1204_SkillTree1"
            },
            "Tree2": {
                "Name": "사전 대비",
                "Desc": "전투 시작 시 즉시 에너지를 <b><color style='color:#f29e38'>15.0</color></b>pt 회복한다",
                "Icon": "SkillIcon_1204_SkillTree2"
            },
            "Tree3": {
                "Name": "장수 파견",
                "Desc": "전투 스킬 발동 후 치명타 확률이 <b><color style='color:#f29e38'>10.0%</color></b> 증가한다. 지속 시간: <b><color style='color:#f29e38'>2.0</color></b>턴",
                "Icon": "SkillIcon_1204_SkillTree3"
            }
        }
    }
}

var _avatarrank_ = {
    "120401": {
        "Pre": {
            "Rank": 1,
            "Name": "곤륜을 파괴하는 성류 뇌격",
            "Desc": "[신군]이 공격 발동 시 지정된 단일 적에 인접한 목표에게 가하는 피해 배율이 추가로 증가한다. 증가 수치는 주목표에게 가한 피해 배율의 <b><color style='color:#f29e38'>25.0%</color></b>이다",
            "Icon": "SkillIcon_1204_Rank1"
        }
    },
    "120402": {
        "Pre": {
            "Rank": 2,
            "Name": "천지를 뒤흔드는 하늘의 창",
            "Desc": "[신군]이 행동한 후 경원은 일반 공격, 전투 스킬, 필살기로 가하는 피해가 <b><color style='color:#f29e38'>20.0%</color></b> 증가한다. 지속 시간: <b><color style='color:#f29e38'>2.0</color></b>턴",
            "Icon": "SkillIcon_1204_Rank2"
        }
    },
    "120403": {
        "Pre": {
            "Rank": 3,
            "Name": "하늘을 꿰뚫는 번개",
            "Desc": "필살기 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 일반 공격 레벨+1, 최대 Lv.<b><color style='color:#f29e38'>10</color></b>",
            "Icon": "SkillIcon_1204_Ultra"
        }
    },
    "120404": {
        "Pre": {
            "Rank": 4,
            "Name": "백사에 떨어진 칼날에 감긴 구름",
            "Desc": "[신군]의 공격은 단마다 경원의 에너지를 <b><color style='color:#f29e38'>2.0</color></b>pt 회복한다",
            "Icon": "SkillIcon_1204_Rank4"
        }
    },
    "120405": {
        "Pre": {
            "Rank": 5,
            "Name": "목숨을 아끼지 않는 백전 장군",
            "Desc": "전투 스킬 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 특성 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>",
            "Icon": "SkillIcon_1204_BP"
        }
    },
    "120406": {
        "Pre": {
            "Rank": 6,
            "Name": "적을 격멸하는 위령(威霊)",
            "Desc": "[신군]의 공격은 단마다 지정된 적을 추가로 취약 상태에 빠트린다.<br>취약 상태의 적은 받는 피해가 <b><color style='color:#f29e38'>12.0%</color></b> 증가하며, 이번 [신군] 공격 종료까지 지속된다. 해당 효과 최대 중첩수: <b><color style='color:#f29e38'>3.0</color></b>스택",
            "Icon": "SkillIcon_1204_Rank6"
        }
    }
}

var _story_ = {
    "1204": [
        {
            "_id": 1,
            "Story": "The Divine Foresight, one of the Seven Arbiter-Generals. Although his appearance may be one of indolence, he is more meticulous than seemingly meets the eye. He does not consider saving a situation from the brink of disaster to be a show of wisdom, and is thus fastidious with routine affairs to avoid any potential problems. Due to his careful management, Xianzhou has enjoyed many years of peace, with Jing Yuan's seemingly lazy demeanor having earned him the moniker of the \"Dozing General.\""
        },
        {
            "_id": 2,
            "Story": "<i>\"Master Diviner, why do we use a square board but round pieces for starchess?\"<br>\"Perhaps it's based around the round sky and square earth? Ancient civilizations believed the earth was flat. This set is modeled after the old days of nation-states and imperial conquest over a singular planet, so naturally it's square. As for the pieces... People back then believed the sky was a round dome, and chess pieces spun around like stars in that dome to reflect in human lives. That's why they are also round.\" <br>\"No, no. That's incorrect.\"<br>\"I've already predicted your next forty-eight moves. Jing Yuan, if you want to distract me with questions, I urge you to stop.\"<br>\"Ah, how could you suspect such malice?\"<br>\"Don't interrupt me. Keep talking.\"<br>\"It's true that chess is a metaphor and describes the human condition. The rules of war are clearly established, with each piece's actions fixed — advance, retreat, and jump. Advance or retreat is always in an orderly manner, which is why the board's square in its orderliness. As for the pieces, the sages said \"use intellect with subtlety and suaveness.\" As each piece is meant to be sentient individuals, they are therefore circular.\"<br>\"The origins of starchess are covered in the </i>Gleaned Pearls of Verdure<i>. I've read lots, Jing Yuan — why are you brazenly lying to me!\"<br>\"Cloud Knight moves to C3, taking your King. You lost, Lady Fu.\"<br>\"Hang on! How did I not see this in my predictions? B—Back up. Let me see that move again.\"<br>\"Chess pieces are like people. Each has its own sentience. There is no going back on the chessboard. How can anyone return to the past? Haha, how can the head of a Commission act like a sore loser?\"</i>"
        },
        {
            "_id": 3,
            "Story": "Of an alliance spanning six mighty Xianzhou ships, the Cloud Knights emerged out of the ashes of the Flaming Catastrophe. They swore an oath to defend the Xianzhou ships and follow Reignbow's decree of The Hunt, a tradition carried out to this day. Despite the incredible longevity of long-life species, few generals have been able to pass the century mark after taking up the mantle due to the bloody nature of warfare. This is not so much fate as it is tradition. As the armed defenders of Xianzhou against crusading abominations, generals not only must take the lead for planning and dispatching, but also take the lead into battle. Amidst countless names erased too quickly and too cruelly in the annals of history, the Divine Foresight Jing Yuan, leader of the Cloud Knights of the Xianzhou Luofu, stands out from the rest with his centuries-old reign. Under his wise strategy, the Luofu's Cloud Knights have made a name for themselves among the Alliance, achieving an exemplary record. While there are those who complained that he feared combat so much so that he seldom resorted to arms, it remains true that his intellect is no less resourceful than the tip of the sharpest sword in solving thorny problems."
        },
        {
            "_id": 4,
            "Story": "One of the hottest pieces of gossip making the rounds today contends that Jing Yuan's family has served the Realm-Keeping Commission for generations.<br><br>According to the foxian custom of having babies \"picking\" their future, parents will put various objects and toys around an infant cub, and get them to choose their future career path by grabbing an item. Jing Yuan's parents hoped he would inherit the mantle of a scholar or official at the Realm-Keeping Commission, but Jing Yuan grabbed the toy sword.<br><br>It seems like prediction from the birthfate tradition came true. After graduating from the academy, Jing Yuan joined the Cloud Knights to escape from a \"typical\" life against his family's wishes.<br><br>His first expedition was recorded in the official Cloud Knights' battle record. The Navis Astriger carrying the troops had to make a forced landing on an ocean planet infested by abominations. One new long-life species known as Puppeteer Jellyfish hijacked the Cloud Knights' minds, stowing onto the ship and almost converting their warship into an alien hive. Jing Yuan quickly became aware of the crisis and identified the requirements of Puppeteer Jellyfish possession, then devised a way against them. The rest of the crew eventually passed this ordeal amongst identical friends and foes, defeated the real enemies, and returned home to safety.<br><br>This bloodless victory showed Jing Yuan's mettle to the Cloud Knights' generals. After returning to the Xianzhou, Jing Yuan demonstrated his adept skill and was appointed to a position of importance in the Knights.<br><br>His quick-witted and practical approaches had repeatedly given his superiors unforgettable surprises — and headaches. In the end, Jing Yuan was invited by the previous Sword Champion of the Luofu to join her team, and so the legend of the High-Cloud Quintet was formed."
        },
        {
            "_id": 5,
            "Story": "As the most famous legend in Xianzhou history, the five heroes of the High-Cloud Quintet gathered to fight together. Their feats were almost endless: Driving out the borisin invading Thalassa. Destroying the alliance between the Houyhnhnms and the wingweavers in the Abundance Axis. Even rescuing the Xianzhou Yuque and defeating the living planet Ketu Mirage, preserving the eyes of the Alliance that gaze out to the stars...<br><br>However, all their achievements were no match for the cruelty of time. The High-Cloud Quintet fell apart after less than a hundred short years. As wars waned, the major ships went their separate ways as the Luofu began patrolling cosmic trade routes, seeking out supplies and support for the Alliance.<br><br>Old friendships became scattered to the winds, and enemies were either captured or dead. Only memories remain. Fallen generals don't have to endure such torment, but those who survive have to go through it all, no matter how great a vision one has dreamed of and no matter how many overwhelming enemies one has defeated, time will always reduce one's strength little by little yet cruelly spares one's life, leaving one cowering in a corner and hating one's own powerlessness.<br><br>Only the truly wise can stand proud in front of the undefeated enemy called time."
        }
    ]
}

var _voice_ = {
    "1204": [
        {
            "Title": "First Meeting",
            "Voice": "I am Jing Yuan, the general of the Luofu Cloud Knights. There's no need for formality. \"General\" is a temporary title, and you can simply call me Jing Yuan."
        },
        {
            "Title": "Greeting",
            "Voice": "Ah, you're here. If you have any interesting stories from your travels, do share them with me."
        },
        {
            "Title": "Parting",
            "Voice": "Mmm, rest well... My apologies. There is still some work to be done and I can't see you out personally."
        },
        {
            "Title": "About Self",
            "Voice": "My past enemies are either dead or captured, and my past friends are scattered to the winds. Now that I think about it, I am indeed an old man..."
        },
        {
            "Title": "Chat: Chess",
            "Voice": "A master of the chessboard does not always make flashy moves. People take delight from one flashy move that saves the day, but never worry when the entire situation teeters towards a loss."
        },
        {
            "Title": "Chat: The Luofu",
            "Voice": "Outsiders perhaps like to abbreviate the Xianzhou Luofu as just Xianzhou, but... the Luofu is not the Xianzhou. The Luofu is the Luofu, no more, no less."
        },
        {
            "Title": "Hobbies",
            "Voice": "Meditating with my eyes closed. That gets more difficult as time goes on."
        },
        {
            "Title": "Annoyances",
            "Voice": "For all of my life, I've been scared of trouble. There are major troubles and minor ones, distant ones and close ones. They need plans, preparations, and all things that need effort..."
        },
        {
            "Title": "Something to Share",
            "Voice": "This spirit is called Lightning-Wielding Thunder-Clapping Spirit-Squashing Lord. It's a name I read from an ancient text, but it's too long to remember, so I just abbreviate it to the Lightning... Lord."
        },
        {
            "Title": "Knowledge",
            "Voice": "I have been bound by mundane duties for years. Not only do I find no fun in my surroundings, but I'm also becoming a rather boring person. If I must talk about something interesting, then it'd be meeting space travelers like yourself."
        },
        {
            "Title": "About Yanqing",
            "Voice": "If you treat him as a child, he'll put on the airs of an adult. If you treat him as an adult, he'll show the temperament of a child."
        },
        {
            "Title": "About Fu Xuan",
            "Voice": "I know what Fu Xuan is thinking of, so I must make her wait. If she is patient enough to wait, then that would be the time."
        },
        {
            "Title": "About Yukong",
            "Voice": "Everyone believes Helm Master Yukong had retired... They don't know that she chose an even harder path after she left her beloved skies behind."
        },
        {
            "Title": "About Tingyun",
            "Voice": "Xianzhou is capable of such bustling trade because of how Amicassadors such as Tingyun socialize so much with the outsiders."
        },
        {
            "Title": "About Luocha",
            "Voice": "I have seen many merchants in my life, but don't you think there aren't many like him, who are in no hurry to do business?"
        },
        {
            "Title": "About Sushang",
            "Voice": "That carefree new Cloud Knight recruit, huh... I was like that once upon a time, but it was a long while ago."
        },
        {
            "Title": "About Bailu",
            "Voice": "It's hard being the High Elder of the Vidyadhara... I hope she remains well in this lifetime."
        },
        {
            "Title": "About Jingliu",
            "Voice": "She taught me the skills with a blade, but we never became close... *sigh* In an endless night, there is nothing closer than the bright moon, always hanging in the sky."
        },
        {
            "Title": "About Blade",
            "Voice": "If he were to forget everything, it would make things a lot easier for me."
        },
        {
            "Title": "About Dan Heng",
            "Voice": "I understand the one I wished to trace... exists now only in memory. But it's probably what's best for him."
        },
        {
            "Title": "About the Crew",
            "Voice": "The Cloudstrider's chromatic echelon has departed once again, and the renewed connection of all worlds is imminent. This is good news for the Alliance... but now that the Star Rail is clear, what action will be taken by the fiends and demons once stranded in that remote corner? ...Alas, another problem for another day."
        },
        {
            "Title": "About the Ten-Lords Commission",
            "Voice": "A sword without a sheath is nothing more than a lethal weapon. The Ten-Lords Commission is the sheath that reigns in our long lives, the yoke that binds itself to us, and the law by which our merits and sins are judged."
        },
        {
            "Title": "Eidolon Activation",
            "Voice": "Those days were left behind with the passage of time."
        },
        {
            "Title": "Character Ascension",
            "Voice": "I always keep my mind sharp, for the lives of the Cloud Knights hinge on my decisions."
        },
        {
            "Title": "Max Level Reached",
            "Voice": "When you want to go fast, go alone. When you want to go far, go together."
        },
        {
            "Title": "Trace Activation",
            "Voice": "The sky is a chessboard, and the moves we make betwixt the stars forge a cosmic destiny."
        },
        {
            "Title": "Added to Team With Yanqing",
            "Voice": "Remember, Yanqing — think before you act."
        },
        {
            "Title": "Added to Team With Fu Xuan",
            "Voice": "Give us an analysis of the situation, Master Diviner."
        },
        {
            "Title": "Added to Team With Jingliu",
            "Voice": "It's been a while... Master."
        },
        {
            "Title": "Added to Team With Dan Heng • Imbibitor Lunae",
            "Voice": "Bygones are bygones... but sometimes I wish things had turned out differently."
        },
        {
            "Title": "Added to Team With Blade",
            "Voice": "It isn't wise to put down the hammer and take up the sword."
        },
        {
            "Title": "Battle Begins: Weakness Break",
            "Voice": "A foregone conclusion."
        },
        {
            "Title": "Battle Begins: Danger Alert",
            "Voice": "A well-matched opponent."
        },
        {
            "Title": "Turn Begins 1",
            "Voice": "Follow my charge."
        },
        {
            "Title": "Turn Begins 2",
            "Voice": "There's no time to lose."
        },
        {
            "Title": "Turn Idling",
            "Voice": "Bide your time, but don't waste it."
        },
        {
            "Title": "Skill 1",
            "Voice": "Conflict is pitiless!"
        },
        {
            "Title": "Skill 2",
            "Voice": "Hear this thunder!"
        },
        {
            "Title": "Hit by Light Attack",
            "Voice": "Was that it?"
        },
        {
            "Title": "Hit by Heavy Attack",
            "Voice": "Trifling."
        },
        {
            "Title": "Ultimate: Activate",
            "Voice": "Time for the masterstroke."
        },
        {
            "Title": "Ultimate: Unleash",
            "Voice": "Radiant spirit, heed my word. Show no mercy!"
        },
        {
            "Title": "Downed",
            "Voice": "Too long behind the lines..."
        },
        {
            "Title": "Return to Battle",
            "Voice": "It's good to be back in the field."
        },
        {
            "Title": "Health Recovery",
            "Voice": "A thousand thanks."
        },
        {
            "Title": "Technique",
            "Voice": "I command it."
        },
        {
            "Title": "Battle Won",
            "Voice": "Battles are chess games — no two are alike."
        },
        {
            "Title": "Treasure Opening 1",
            "Voice": "A diamond in the rough."
        },
        {
            "Title": "Treasure Opening 2",
            "Voice": "Oh? A delightful surprise."
        },
        {
            "Title": "Precious Treasure Opening",
            "Voice": "A rare find such as this is best suited for your keeping."
        },
        {
            "Title": "Successful Puzzle-Solving 1",
            "Voice": "There was more than met the eye."
        },
        {
            "Title": "Successful Puzzle-Solving 2",
            "Voice": "These mechanisms function in intriguing ways."
        },
        {
            "Title": "Enemy Target Found",
            "Voice": "When faced with an army, bide your time and time your attack."
        },
        {
            "Title": "Returning to Town",
            "Voice": "A few games of chess will while away the time."
        }
    ]
}

var _notes_ = {
    "1204": []
}

var _adiff_ = {
    "1204": {}
}