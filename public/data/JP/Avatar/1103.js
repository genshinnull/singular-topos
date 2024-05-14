// Auto Generated

var _avatarskill_ = {
    "110301": {
        "Pre": {
            "Name": "雷鳴音階",
            "MaxLevel": 9,
            "Type": "通常攻撃",
            "Tag": "単体攻撃",
            "Desc": "指定した敵単体にセーバルの攻撃力@ <b>#1[p]</b> #分の雷属性ダメージを与える。",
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
            "Icon": "SkillIcon_1103_Normal"
        }
    },
    "110302": {
        "Pre": {
            "Name": "スパーク",
            "MaxLevel": 15,
            "Type": "戦闘スキル",
            "Tag": "拡散攻撃",
            "Desc": "指定した敵単体にセーバルの攻撃力@ <b>#1[p]</b> #分の雷属性ダメージを与え、隣接する敵にセーバルの攻撃力@ <b>#2[p]</b> #分の雷属性ダメージを与える。さらに <b>#3[p]</b> の<u>基礎確率</u>で攻撃を受けた敵を感電状態にする、 <b>#4[f]</b> ターン継続。<br>感電状態の敵はターンが回ってくるたびに、セーバルの攻撃力@ <b>#5[p]</b> #分の雷属性持続ダメージを受ける。",
            "Params": [
                [
                    0.7,
                    0.3,
                    0.8,
                    2.0,
                    0.4
                ],
                [
                    0.77,
                    0.33,
                    0.8,
                    2.0,
                    0.44
                ],
                [
                    0.84,
                    0.36,
                    0.8,
                    2.0,
                    0.48
                ],
                [
                    0.91,
                    0.39,
                    0.8,
                    2.0,
                    0.52
                ],
                [
                    0.98,
                    0.42,
                    0.8,
                    2.0,
                    0.56
                ],
                [
                    1.05,
                    0.45,
                    0.8,
                    2.0,
                    0.62
                ],
                [
                    1.1375,
                    0.4875,
                    0.8,
                    2.0,
                    0.7
                ],
                [
                    1.225,
                    0.525,
                    0.8,
                    2.0,
                    0.8
                ],
                [
                    1.3125,
                    0.5625,
                    0.8,
                    2.0,
                    0.92
                ],
                [
                    1.4,
                    0.6,
                    0.8,
                    2.0,
                    1.04
                ],
                [
                    1.47,
                    0.63,
                    0.8,
                    2.0,
                    1.092
                ],
                [
                    1.54,
                    0.66,
                    0.8,
                    2.0,
                    1.144
                ],
                [
                    1.61,
                    0.69,
                    0.8,
                    2.0,
                    1.196
                ],
                [
                    1.68,
                    0.72,
                    0.8,
                    2.0,
                    1.248
                ],
                [
                    1.75,
                    0.75,
                    0.8,
                    2.0,
                    1.3
                ]
            ],
            "BP": -1,
            "SPAdd": 30.0,
            "AttackType": "BPSkill",
            "Stance": [
                2.0,
                0.0,
                1.0
            ],
            "Icon": "SkillIcon_1103_BP"
        }
    },
    "110303": {
        "Pre": {
            "Name": "機械ブーム登場！",
            "MaxLevel": 15,
            "Type": "必殺技",
            "Tag": "全体攻撃",
            "Desc": "敵全体にセーバルの攻撃力@ <b>#1[p]</b> #分の雷属性ダメージを与え、敵の感電状態+ <b>#2[f]</b> ターン。",
            "Params": [
                [
                    1.08,
                    2.0
                ],
                [
                    1.152,
                    2.0
                ],
                [
                    1.224,
                    2.0
                ],
                [
                    1.296,
                    2.0
                ],
                [
                    1.368,
                    2.0
                ],
                [
                    1.44,
                    2.0
                ],
                [
                    1.53,
                    2.0
                ],
                [
                    1.62,
                    2.0
                ],
                [
                    1.71,
                    2.0
                ],
                [
                    1.8,
                    2.0
                ],
                [
                    1.872,
                    2.0
                ],
                [
                    1.944,
                    2.0
                ],
                [
                    2.016,
                    2.0
                ],
                [
                    2.088,
                    2.0
                ],
                [
                    2.16,
                    2.0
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
            "Icon": "SkillIcon_1103_Ultra"
        }
    },
    "110304": {
        "Pre": {
            "Name": "情熱コード",
            "MaxLevel": 15,
            "Type": "天賦",
            "Tag": "強化",
            "Desc": "攻撃を行った後、すべての感電状態の敵にセーバルの攻撃力@ <b>#1[p]</b> #分の雷属性<u>付加ダメージ</u>を与える。<br><br>@<b>付加ダメージ</b>#<br>攻撃を受けたターゲットがさらにダメージを1回受ける。このダメージは攻撃とは見なされない。",
            "Params": [
                [
                    0.36
                ],
                [
                    0.396
                ],
                [
                    0.432
                ],
                [
                    0.468
                ],
                [
                    0.504
                ],
                [
                    0.54
                ],
                [
                    0.585
                ],
                [
                    0.63
                ],
                [
                    0.675
                ],
                [
                    0.72
                ],
                [
                    0.756
                ],
                [
                    0.792
                ],
                [
                    0.828
                ],
                [
                    0.864
                ],
                [
                    0.9
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1103_Passive"
        }
    },
    "110306": {
        "Pre": {
            "Name": "攻撃",
            "MaxLevel": 1,
            "Type": "",
            "Tag": "",
            "Desc": "敵を攻撃。戦闘に入った後、敵の対応する属性の靭性を削る。",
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
            "Icon": "SkillIcon_1103_Normal"
        }
    },
    "110307": {
        "Pre": {
            "Name": "おやすみ、ベロブルグ",
            "MaxLevel": 1,
            "Type": "秘技",
            "Tag": "",
            "Desc": "敵を攻撃。戦闘に入った後、ランダムな敵単体にセーバルの攻撃力 <b>#4[p]</b> 分の雷属性ダメージを与え、 <b>#1[p]</b> の<u>基礎確率</u>で敵単体それぞれに感電状態を付与する、 <b>#3[f]</b> ターン継続。<br>感電状態の敵はターンが回ってくるたびに、セーバルの攻撃力 <b>#2[p]</b> 分の雷属性持続ダメージを受ける。",
            "Params": [
                [
                    1.0,
                    0.5,
                    3.0,
                    0.5
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "AttackType": "Maze",
            "Stance": [
                2.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1103_Maze"
        }
    }
}

var _avatarskilltree_ = {
    "1103": {
        "Pre": {
            "Add": {
                "CriticalChanceBase": 0.187,
                "StatusProbabilityBase": 0.18,
                "StatusResistanceBase": 0.1
            },
            "Tree1": {
                "Name": "ロック",
                "Desc": "戦闘スキルを発動した時、攻撃を受けた敵が感電状態になる基礎確率+ <b><color style='color:#f29e38'>20.0%</color></b> 。",
                "Icon": "SkillIcon_1103_SkillTree1"
            },
            "Tree2": {
                "Name": "電子音",
                "Desc": "戦闘開始時、EPを <b><color style='color:#f29e38'>15.0</color></b> 回復する。",
                "Icon": "SkillIcon_1103_SkillTree2"
            },
            "Tree3": {
                "Name": "狂熱",
                "Desc": "敵を倒した後、攻撃力+ <b><color style='color:#f29e38'>20.0%</color></b> 、 <b><color style='color:#f29e38'>2.0</color></b> ターン継続。",
                "Icon": "SkillIcon_1103_SkillTree3"
            }
        }
    }
}

var _avatarrank_ = {
    "110301": {
        "Pre": {
            "Rank": 1,
            "Name": "いつまでも鳴り響け",
            "Desc": "通常攻撃は指定した敵に隣接するランダムな敵に、通常攻撃のダメージ <b><color style='color:#f29e38'>60.0%</color></b> 分の雷属性ダメージを与える。",
            "Icon": "SkillIcon_1103_Rank1"
        }
    },
    "110302": {
        "Pre": {
            "Rank": 2,
            "Name": "アンコール！",
            "Desc": "天賦の付加ダメージを1回発動するたびに、セーバルはEPを <b><color style='color:#f29e38'>4.0</color></b> 回復する。",
            "Icon": "SkillIcon_1103_Rank2"
        }
    },
    "110303": {
        "Pre": {
            "Rank": 3,
            "Name": "聞け、歯車の鼓動を",
            "Desc": "戦闘スキルのLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。通常攻撃のLv.+1、最大Lv. <b><color style='color:#f29e38'>10</color></b> まで。",
            "Icon": "SkillIcon_1103_BP"
        }
    },
    "110304": {
        "Pre": {
            "Rank": 4,
            "Name": "噪音を鳴らせ！",
            "Desc": "必殺技を発動した時、 <b><color style='color:#f29e38'>100.0%</color></b> の基礎確率で感電状態でない敵を、戦闘スキルが与えるものと同じ感電状態にする。",
            "Icon": "SkillIcon_1103_Rank4"
        }
    },
    "110305": {
        "Pre": {
            "Rank": 5,
            "Name": "ベロブルグ最強音！",
            "Desc": "必殺技のLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。天賦のLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。",
            "Icon": "SkillIcon_1103_Ultra"
        }
    },
    "110306": {
        "Pre": {
            "Rank": 6,
            "Name": "この一曲、<br>天穹を貫く！",
            "Desc": "感電状態の敵に対するセーバルの与ダメージ+ <b><color style='color:#f29e38'>30.0%</color></b> 。",
            "Icon": "SkillIcon_1103_Rank6"
        }
    }
}

var _story_ = {
    "1103": [
        {
            "_id": 1,
            "Story": "The free and rebellious eldest daughter of the Landau family. Once a close friend of Cocolia's, she is now a mechanic purely because she likes this job.<br>In the Everwinter-stricken Belobog, she opened a workshop called \"Neverwinter\" that puts business on hold from time to time for outdoor rock 'n' roll performances.<br>And should anyone ask her about the workshop's profits... \"This is just a hobby, dear. I'm not short on money.\""
        },
        {
            "_id": 2,
            "Story": "This is the most talented mechanic in all of Belobog and rock star. Did we mention she's also the sister of Captain Gepard Landau of the Silvermane Guards?<br><br><i>\"Stop. Stop that. Keep the first part, and leave out the second part.\"<br>\"I'd like you not to gloss over my identity like that... I, Serval Landau, am no one's accessory.\"<br><br>\"...Oh, there's nothing else afterward? Okay. Let me chip in then: If something's broken, drop into the Neverwinter Workshop in the Administrative District to see me, any time.\"<br>\"What's that, you wanna hear some rock'n'roll? Well, that's even better — drop into our Neverwinter Workshop in the Administrative District to rock this city — with Mechanical Fever!\"</i>"
        },
        {
            "_id": 3,
            "Story": "Serval Landau owns a piece of land in the heart of Belobog's Administrative District — the Neverwinter Workshop — where she in theory makes a living from her mechanical repairs.<br><br>But to be more precise, almost all of this genius mechanic's time is spent repairing and making improvements to various musical instruments...<br><br><i>\"Tsk, don't pay any attention to that magazine! I'm a reputable business owner...\"<br>\"From geomarrow radiators to car engines — or even a Silvermane automaton — it's no trouble at all. As well as maintenance and renovations of ordinary appliances, I also provide a modding service.\"<br>\"Like fitting an external drill bit to a snowplow, or a ballistic trajectory calculator to a toaster... That kinda stuff.\"<br><br>\"Ah? You want to know how's business going? Hey, don't ask so many questions — you know I like to fool around with music in my spare time.\"<br>\"Anyway, I never planned on making a fortune... Life's too short. Why not plunge yourself into your hobbies?\"</i>"
        },
        {
            "_id": 4,
            "Story": "Serval was able to rekindle her passion for music after cutting off all connections with her family.<br><br>This led to her prestigious workshop becoming a base for her to rock out — despite suffering constant complaints, this cutting-edge art style from before the Eternal Freeze is still sought out by hordes of hipster kids...<br><br><i>\"Oh, I give up! Can you trashy tabloids and your so-called \"music critics\" focus on what's important, please? 'Suffering constant complaints'... 'hipster kids'... My fans and I would dispute that!\"<br>\"But I suppose it's true that Mechanical Fever is popular with youths — at that age, kids are either full of enthusiasm or are underappreciated...\"<br>\"No matter what your mood is, you always have to vent sometimes. And rocking out with me just so happens to be the best way of doing that!\"<br><br>\"...Just like what I did back in the day.\"<br>\"Ahh, it's fine! Don't worry. I was just suddenly reminiscing about the past...\"</i>"
        },
        {
            "_id": 5,
            "Story": "In days gone by, everyone knew that Serval Landau was the smartest out of all the Silvermane Guards — 80% of the rumors about the talented elder daughter of the Landaus are based around this fact.<br><br>However those rumors were almost instantly replaced by a new piece of gossip a few years ago. Why was she, who had always been close with the Supreme Guardian, being fired from the armed forces with no prior warning? Does Serval hold a grudge about it? Everyone has their own theory.<br><br><i>\"The answer to the first question is simple: 'No comment.' This is the Silvermane Guards's top secret. I hope you understand.\"<br>\"And as for the second question...\"<br><br>\"I... I don't give two hoots. Think about it. Is there anything better than living out a justifiably leisurely life? I prefer to say that woman helped me out — I really owe her a debt!\"<br>\"In this world, it's better to enjoy the present moment... No, who am I kidding.\"<br><br>\"If our ends are already doomed, there will be no such thing as true joy.\"</i>"
        }
    ]
}

var _voice_ = {
    "1103": [
        {
            "Title": "First Meeting",
            "Voice": "Hi Trailblazer, the name's Serval Landau, I'm a Belobog mechanic. Of course, that's really just what I do on the side — rock 'n' roll is my main occupation."
        },
        {
            "Title": "Greeting",
            "Voice": "Huh? You start work this early?"
        },
        {
            "Title": "Parting",
            "Voice": "Signing off now! Time to get some songwriting going~"
        },
        {
            "Title": "About Self: Landau",
            "Voice": "If we Landaus have one thing in common, it's that we're all stubborn in our own way."
        },
        {
            "Title": "Chat: Working as a Mechanic",
            "Voice": "If you wanna make sure you don't burn yourself out or stifle your creativity, then don't push yourself too hard at work~"
        },
        {
            "Title": "Chat: Band",
            "Voice": "Pela's got a lot on her plate — plus she also does volunteer work on the weekends sometimes. That's why we usually schedule Mechanical Fever's rehearsals at night."
        },
        {
            "Title": "Hobbies",
            "Voice": "Since I do rock 'n' roll full-time, I'd say my hobby is... work? What's wrong with that?"
        },
        {
            "Title": "Annoyances",
            "Voice": "I always get people asking me how my workshop makes money when it's not trading. Use your brain! It doesn't!"
        },
        {
            "Title": "Something to Share",
            "Voice": "Mechanics, research, and music are all things I'm pretty good at, wouldn't you say? But I guess making money's not on the list..."
        },
        {
            "Title": "Knowledge",
            "Voice": "When Bronya becomes the supreme guardian, do you reckon she'll let me perform at Golden Theater? I'll re-arrange that \"Supreme Guardian\" stage show and make it a rock 'n' roll musical!"
        },
        {
            "Title": "About Gepard",
            "Voice": "If he paid more attention to his affairs, it'd save me a lot of headaches... I guess I do create a few headaches for him too... Maybe we're even."
        },
        {
            "Title": "About Pela",
            "Voice": "She's a flower-growing drummer and a great report writer. Name a more reliable girl. I'll wait."
        },
        {
            "Title": "About Bronya",
            "Voice": "Bronya's a good kid — you can tell she learned a lot from Cocolia. *sigh* It's been a while since we saw each other. I miss her."
        },
        {
            "Title": "About Cocolia",
            "Voice": "The Cocolia I knew would sit on the roof and listen to my songs, but... not the supreme guardian."
        },
        {
            "Title": "About Sampo",
            "Voice": "Hah, that guy. One of these days he's gonna get busted by my brother."
        },
        {
            "Title": "About Lynx",
            "Voice": "Lynxy? ...She's more like me. Ah, don't tell my brother that, he hates hearing it."
        },
        {
            "Title": "Eidolon Activation",
            "Voice": "Rock 'n' roll might be my only true companion..."
        },
        {
            "Title": "Character Ascension",
            "Voice": "Nice! I should write this into my next song..."
        },
        {
            "Title": "Max Level Reached",
            "Voice": "That's it? I've peaked already?"
        },
        {
            "Title": "Trace Activation",
            "Voice": "Ta-da! Another one off the to-do list."
        },
        {
            "Title": "Added to Team With Pela",
            "Voice": "Just like being on stage, right Pela? I'll follow your rhythm."
        },
        {
            "Title": "Added to Team With Gepard",
            "Voice": "*sigh* You again, Geppie? Leave some fun for me this time."
        },
        {
            "Title": "Added to Team With Lynx",
            "Voice": "Ready, Lynxy? Let's rock!"
        },
        {
            "Title": "Added to Team With Bronya",
            "Voice": "*sigh* Your mother would be proud of you, Bronya."
        },
        {
            "Title": "Battle Begins: Weakness Break",
            "Voice": "Time for the main event."
        },
        {
            "Title": "Battle Begins: Danger Alert",
            "Voice": "Here to crash the party?"
        },
        {
            "Title": "Turn Begins 1",
            "Voice": "Pretty good crowd today."
        },
        {
            "Title": "Turn Begins 2",
            "Voice": "This song's just for you~"
        },
        {
            "Title": "Turn Idling",
            "Voice": "The audience is waiting!"
        },
        {
            "Title": "Basic ATK",
            "Voice": "Let's rock!"
        },
        {
            "Title": "Skill 1",
            "Voice": "Keep up with my tempo!"
        },
        {
            "Title": "Skill 2",
            "Voice": "Turn up the volume!"
        },
        {
            "Title": "Hit by Light Attack",
            "Voice": "That's it?"
        },
        {
            "Title": "Hit by Heavy Attack",
            "Voice": "Not bad."
        },
        {
            "Title": "Ultimate: Activate",
            "Voice": "Ready to lose yourself?"
        },
        {
            "Title": "Ultimate: Unleash",
            "Voice": "Fight it or rock with it... my music conquers all!"
        },
        {
            "Title": "Downed",
            "Voice": "The show... must go on..."
        },
        {
            "Title": "Return to Battle",
            "Voice": "Time for an encore~"
        },
        {
            "Title": "Health Recovery",
            "Voice": "Ah~ Ready to jam~"
        },
        {
            "Title": "Technique",
            "Voice": "Can't stop the rock!"
        },
        {
            "Title": "Battle Won",
            "Voice": "The best is yet to come!"
        },
        {
            "Title": "Treasure Opening 1",
            "Voice": "Wow, good stuff."
        },
        {
            "Title": "Treasure Opening 2",
            "Voice": "Wow!"
        },
        {
            "Title": "Precious Treasure Opening",
            "Voice": "Never expected to find this here!"
        },
        {
            "Title": "Successful Puzzle-Solving 1",
            "Voice": "I'm getting the hang of this."
        },
        {
            "Title": "Successful Puzzle-Solving 2",
            "Voice": "Wish I had time to examine its inner workings!"
        },
        {
            "Title": "Enemy Target Found",
            "Voice": "Huh, these targets will make for good practice~"
        },
        {
            "Title": "Returning to Town",
            "Voice": "There's inspiration in every glance and every breeze."
        }
    ]
}

var _notes_ = {
    "1103": []
}

var _adiff_ = {
    "1103": {}
}