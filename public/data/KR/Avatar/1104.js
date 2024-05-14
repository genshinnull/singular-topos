// Auto Generated

var _avatarskill_ = {
    "110401": {
        "Pre": {
            "Name": "의지의 주먹",
            "MaxLevel": 9,
            "Type": "일반 공격",
            "Tag": "단일 공격",
            "Desc": "지정된 단일 적에게 게파드 공격력 @<b>#1[p]</b>#만큼의 얼음 속성 피해를 가한다",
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
            "Icon": "SkillIcon_1104_Normal"
        }
    },
    "110402": {
        "Pre": {
            "Name": "위협의 일격",
            "MaxLevel": 15,
            "Type": "전투 스킬",
            "Tag": "단일 공격",
            "Desc": "지정된 단일 적에게 게파드 공격력 @<b>#1[p]</b>#만큼의 얼음 속성 피해를 주며 피격된 적은 <b>#2[p]</b>의 <u>기본 확률</u>로 빙결 상태에 빠진다. 지속 시간: <b>#3[f]</b>턴.<br>빙결 상태의 적은 행동할 수 없으며 턴이 시작될 때마다 게파드 공격력 @<b>#4[p]</b>#만큼의 얼음 속성 <u>추가 피해</u>를 받는다<br><br>@<b>추가 피해</b>#<br>피격자에게 추가로 1회 피해를 가한다. 이번 피해는 1회 공격을 가한 것으로 간주하지 않는다",
            "Params": [
                [
                    1.0,
                    0.65,
                    1.0,
                    0.3
                ],
                [
                    1.1,
                    0.65,
                    1.0,
                    0.33
                ],
                [
                    1.2,
                    0.65,
                    1.0,
                    0.36
                ],
                [
                    1.3,
                    0.65,
                    1.0,
                    0.39
                ],
                [
                    1.4,
                    0.65,
                    1.0,
                    0.42
                ],
                [
                    1.5,
                    0.65,
                    1.0,
                    0.45
                ],
                [
                    1.625,
                    0.65,
                    1.0,
                    0.4875
                ],
                [
                    1.75,
                    0.65,
                    1.0,
                    0.525
                ],
                [
                    1.875,
                    0.65,
                    1.0,
                    0.5625
                ],
                [
                    2.0,
                    0.65,
                    1.0,
                    0.6
                ],
                [
                    2.1,
                    0.65,
                    1.0,
                    0.63
                ],
                [
                    2.2,
                    0.65,
                    1.0,
                    0.66
                ],
                [
                    2.3,
                    0.65,
                    1.0,
                    0.69
                ],
                [
                    2.4,
                    0.65,
                    1.0,
                    0.72
                ],
                [
                    2.5,
                    0.65,
                    1.0,
                    0.75
                ]
            ],
            "BP": -1,
            "SPAdd": 30.0,
            "AttackType": "BPSkill",
            "Stance": [
                2.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1104_BP"
        }
    },
    "110403": {
        "Pre": {
            "Name": "영원의 벽",
            "MaxLevel": 15,
            "Type": "필살기",
            "Tag": "방어",
            "Desc": "모든 아군에게 게파드 방어력 @<b>#1[p]</b>#+@<b>#3[f]</b>#만큼의 피해를 상쇄할 수 있는 실드를 제공한다. 지속 시간: <b>#2[f]</b>턴",
            "Params": [
                [
                    0.3,
                    3.0,
                    150.0
                ],
                [
                    0.31875,
                    3.0,
                    240.0
                ],
                [
                    0.3375,
                    3.0,
                    307.5
                ],
                [
                    0.35625,
                    3.0,
                    375.0
                ],
                [
                    0.375,
                    3.0,
                    420.0
                ],
                [
                    0.39,
                    3.0,
                    465.0
                ],
                [
                    0.405,
                    3.0,
                    498.75
                ],
                [
                    0.42,
                    3.0,
                    532.5
                ],
                [
                    0.435,
                    3.0,
                    566.25
                ],
                [
                    0.45,
                    3.0,
                    600.0
                ],
                [
                    0.465,
                    3.0,
                    633.75
                ],
                [
                    0.48,
                    3.0,
                    667.5
                ],
                [
                    0.495,
                    3.0,
                    701.25
                ],
                [
                    0.51,
                    3.0,
                    735.0
                ],
                [
                    0.525,
                    3.0,
                    768.75
                ]
            ],
            "BP": 0,
            "SPAdd": 5.0,
            "SPNeed": 100.0,
            "AttackType": "Ultra",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1104_Ultra"
        }
    },
    "110404": {
        "Pre": {
            "Name": "불굴의 몸",
            "MaxLevel": 15,
            "Type": "특성",
            "Tag": "회복",
            "Desc": "게파드는 치명적인 공격을 받아도 <u>전투 불능 상태</u>에 빠지지 않으며 자신의 HP 최대치 @<b>#1[p]</b>#만큼의 HP를 즉시 회복한다. 해당 효과는 단일 전투에서 1회만 발동한다<br><br>@<b>전투 불능 상태</b>#<br>아군의 현재 HP가 소모되어 0이 됐을 시 진입하는 특수한 상태. 해당 상태에 있으면 목표는 전투를 계속할 수 없다",
            "Params": [
                [
                    0.25
                ],
                [
                    0.275
                ],
                [
                    0.3
                ],
                [
                    0.325
                ],
                [
                    0.35
                ],
                [
                    0.375
                ],
                [
                    0.40625
                ],
                [
                    0.4375
                ],
                [
                    0.46875
                ],
                [
                    0.5
                ],
                [
                    0.525
                ],
                [
                    0.55
                ],
                [
                    0.575
                ],
                [
                    0.6
                ],
                [
                    0.625
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1104_Passive"
        }
    },
    "110406": {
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
            "Icon": "SkillIcon_1104_Normal"
        }
    },
    "110407": {
        "Pre": {
            "Name": "감정의 증표",
            "MaxLevel": 1,
            "Type": "비술",
            "Tag": "방어",
            "Desc": "비술 사용 후 다음 전투 시작 시 모든 아군에게 게파드 방어력 <b>#1[p]</b>+<b>#3[f]</b>만큼의 피해를 상쇄할 수 있는 실드를 제공한다. 지속 시간: <b>#2[f]</b>턴",
            "Params": [
                [
                    0.24,
                    2.0,
                    150.0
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
            "Icon": "SkillIcon_1104_Maze"
        }
    }
}

var _avatarskilltree_ = {
    "1104": {
        "Pre": {
            "Add": {
                "IceAddedRatio": 0.224,
                "StatusResistanceBase": 0.18,
                "DefenceAddedRatio": 0.125
            },
            "Tree1": {
                "Name": "강직",
                "Desc": "게파드가 적에게 피격될 확률이 증가한다",
                "Icon": "SkillIcon_1104_SkillTree1"
            },
            "Tree2": {
                "Name": "지휘관",
                "Desc": "[불굴의 몸] 발동 후 게파드의 에너지가 즉시 <b><color style='color:#f29e38'>100%</color></b>까지 회복된다",
                "Icon": "SkillIcon_1104_SkillTree2"
            },
            "Tree3": {
                "Name": "전의",
                "Desc": "게파드의 공격력이 현재 방어력의 <b><color style='color:#f29e38'>35.0%</color></b>만큼 증가하며, 턴이 시작될 때마다 갱신된다",
                "Icon": "SkillIcon_1104_SkillTree3"
            }
        }
    }
}

var _avatarrank_ = {
    "110401": {
        "Pre": {
            "Rank": 1,
            "Name": "근면 성실",
            "Desc": "전투 스킬 발동 시 피격된 적이 빙결 상태에 빠질 기본 확률이 <b><color style='color:#f29e38'>35.0%</color></b> 증가한다",
            "Icon": "SkillIcon_1104_Rank1"
        }
    },
    "110402": {
        "Pre": {
            "Rank": 2,
            "Name": "남은 추위",
            "Desc": "전투 스킬로 적에게 부여한 빙결 상태가 해제된 후 목표의 속도가 <b><color style='color:#f29e38'>20.0%</color></b> 감소한다. 지속 시간: <b><color style='color:#f29e38'>1.0</color></b>턴",
            "Icon": "SkillIcon_1104_Rank2"
        }
    },
    "110403": {
        "Pre": {
            "Rank": 3,
            "Name": "난공불락",
            "Desc": "필살기 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 특성 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>",
            "Icon": "SkillIcon_1104_Ultra"
        }
    },
    "110404": {
        "Pre": {
            "Rank": 4,
            "Name": "지성이면 감천",
            "Desc": "게파드가 필드에 있으면 모든 아군의 효과 저항이 <b><color style='color:#f29e38'>20.0%</color></b> 증가한다",
            "Icon": "SkillIcon_1104_Rank4"
        }
    },
    "110405": {
        "Pre": {
            "Rank": 5,
            "Name": "강철 같은 주먹",
            "Desc": "전투 스킬 레벨+2, 최대 Lv.<b><color style='color:#f29e38'>15</color></b>. 일반 공격 레벨+1, 최대 Lv.<b><color style='color:#f29e38'>10</color></b>",
            "Icon": "SkillIcon_1104_BP"
        }
    },
    "110406": {
        "Pre": {
            "Rank": 6,
            "Name": "불굴의 결의",
            "Desc": "특성 발동 시 게파드가 즉시 행동하고, 현재 HP의 회복량이 자신 HP 최대치의 <b><color style='color:#f29e38'>50.0%</color></b>만큼 추가로 증가한다",
            "Icon": "SkillIcon_1104_Rank6"
        }
    }
}

var _story_ = {
    "1104": [
        {
            "_id": 1,
            "Story": "The honorable and upstanding captain of the Silvermane Guards who bears the noble Landau family name.<br>In the frost-whipped city of Belobog, life can still go on in normality...<br>This is in no small part thanks to Gepard and his Silvermane Guards who protect the peace of everyday life."
        },
        {
            "_id": 2,
            "Story": "The young captain stands atop the northern rampart.<br><br>He surveys the pale wastelands before him, and watches the strange beings from the Fragmentum forming a broiling swarm in the distance amid the snow. He sees the fearless Silvermane Guards lining up in formation to guard the city, like a defensive parapet.<br><br>That was his original position. Back when he was still a humble private, he'd sworn to serve as Belobog's strongest shield and pledged to live and die with his comrades. This hasn't changed when he became a captain. This isn't some fireside joke of the Silvermane Guards, because Qlipoth is testimony to this oath.<br><br>However, right at this time, he isn't where he should be — and this is at the request of the Supreme Guardian.<br><br>What exactly is the Supreme Guardian thinking? The young captain has no idea. But he soon forces himself to focus on the conflict at hand.<br><br><i>\"Remember, Gepard Landau.\"<br>\"Doubt breeds arrogance, and doubt breeds evil. As a model for Belobog, you shouldn't overthink.\"</i><br><br>The young captain stands atop the northern rampart."
        },
        {
            "_id": 3,
            "Story": "After the most epic of battles, the few surviving Silvermane guards made their way back to Belobog. The Supreme Guardian ordered an immediate parade to celebrate this hard-earned victory. For more than three days and nights, the whole city reveled in a carnival with great laughter and joy. The celebration reached its climax at an awards ceremony for the Silvermane Guards.<br><br>Under the watchful gaze of the crowds, the Supreme Guardian presented an award to the greatest soldiers for outstanding military service. This young captain from a noble house quietly puts on the arm armor forged out of Geomarrow — Light, flexible, and strong, while radiating a light reminiscent of auroras — That's the only impression he had of this treasure.<br><br>How many of his comrades' lives had been exchanged for such a glorious medal? He forces himself not to think about it. For now, he could only meet the expectations of the Supreme Guardian and all of Belobog with a smile — because this is what a loyal soldier must do.<br><br>The moment the captain finishes putting on the arm armor, a brilliant beam of light shoots out from the joints between the plates. The crowd erupts into a spontaneous and prolonged applause.<br><br>Nobody sees the weary faces beneath the helmets of those Silvermane Guards — they merely thought this is a triumphant victory."
        },
        {
            "_id": 4,
            "Story": "The Supreme Guardian made the correct choice.<br><br>After the war, many residents of Belobog could finally let out a sigh of relief and pick up the pieces of their simple lives. However, not even the Captain himself could have imagined that after this facade for peace, they would face an ever more tragic all-out war. Without outside help, this protracted war would usher in the demise of all Belobog.<br><br>Right now, he is checking whether his shield, Earthwork, is still functioning as before. This heavy force field device was hand-crafted by his sister out of an instrument case — and if anything is broken, the poor captain would have to rely on his rockstar of a sister to help fix it.<br><br><i>\"Gepard, if — and I do mean, if — \"</i> he thinks back to her words, <i>\"If one day, the Supreme Guardian orders you to abandon the people of Belobog to complete some goal of hers... What would you do?\"</i><br><i>\"She would never do that. She is the Supreme Guardian.\"</i> He was resolute.<br><i>\"I'm speaking hypothetically.\"</i> She looked at him.<br><i>\"I'm not sure why you're asking, but I've pledged an Oath of Preservation to Qlipoth. I will protect Belobog and her people at any cost — including my own life, of course.\"<br>\"If one day, protecting the people means disobeying the Supreme Guardian's orders — and if either choice would land me in danger — then I'd still choose the former, because that is what I'm supposed to do.\"</i><br>They both fell silent, before she laughed out loud.<br><i>\"Gepard, oh Gepard...\"<br>\"You really are a Landau, aren't you?\"</i>"
        },
        {
            "_id": 5,
            "Story": "The young captain stands atop the northern rampart.<br><br>He glances out the corner of his eye at the esteemed Guardian. He sees her head held high as she gazes into the blizzard, as if nothing in the city below has anything to do with her. Her people could not make her happy or angry, sad, or scared. There is only emptiness in those eyes.<br><br>What exactly is the Supreme Guardian thinking? The young captain racks his brains, but could not find any answer.<br><br>The cacophony of elegant bagpipes explodes in the air to signify the beginning of the assault, instantly shredding the snow curtain — and those brave warriors in blue uniform respond to the call, lifting up their halberds one after the other and pointing the tips at the swarming hordes of alien monsters. Beneath the cover of artillery, they commence their charge to the death.<br><br>Gepard Landau, what should you think about this? The young captain racks his brains.<br><br><i>\"Remember, Gepard Landau — \"<br>\"You will defend Belobog and her people at any cost — you will never let down the people you're supposed to protect... Never bring the Landau name into shame!\"</i><br><br>This time, the young captain finally finds his answer<br>— as he strides out towards the battlefield."
        }
    ]
}

var _voice_ = {
    "1104": [
        {
            "Title": "First Meeting",
            "Voice": "My name is Gepard Landau, I'm a captain of the Silvermane Guards. If you discover anything suspicious in the city, you can always report it to me."
        },
        {
            "Title": "Greeting",
            "Voice": "You're here. I just finished training."
        },
        {
            "Title": "Parting",
            "Voice": "My apologies, I still have an assignment to attend to. I'll have to see you off from here."
        },
        {
            "Title": "About Self",
            "Voice": "As a Silvermane Guard, I observe the oath not because I fear to go against it, but because I am obliged to uphold it."
        },
        {
            "Title": "Chat: Belobog",
            "Voice": "Belobog is far from buried in the snow curtain. This city is the planet's last bastion against the ferocity of the Eternal Freeze."
        },
        {
            "Title": "Hobbies",
            "Voice": "I grow flowers, *sigh* ...It's just that I'm not very good at it."
        },
        {
            "Title": "Annoyances",
            "Voice": "My sister's songs are very popular among the Guards — there's always someone singing one when we're off duty. Recently I've found myself humming them without realizing, even when I'm on duty... *sigh*"
        },
        {
            "Title": "Something to Share",
            "Voice": "The Landau family has had the honor and responsibility of serving the supreme guardians for generations. Only by becoming a shield for the people is one worthy of the title \"Architect.\""
        },
        {
            "Title": "Knowledge",
            "Voice": "Lately, many children have come to ask me how to become a captain... *sigh* To be honest, the best advice I can give is to keep training and have a balanced diet."
        },
        {
            "Title": "About Bronya",
            "Voice": "Lady Bronya has ventured deep into the most dangerous regions of the front line with us — many times for that matter."
        },
        {
            "Title": "About Serval",
            "Voice": "Many people seem to like talking about how my sister changed since she left the Guards, but in reality... she's exactly the same person."
        },
        {
            "Title": "About Pela",
            "Voice": "I heard my sister started asking Pela to look after my flowers when I'm away... I hope it's not too much trouble for her."
        },
        {
            "Title": "About Cocolia",
            "Voice": "I've always firmly believed that no one knows this city better or loves it more than the supreme guardian."
        },
        {
            "Title": "About Sampo",
            "Voice": "He's very... cunning. According to leads provided by citizens, he's got his hands on a number of ancient relics. He sold off most of them, but it seems he's using others to commit various frauds."
        },
        {
            "Title": "About Lynx",
            "Voice": "My little sister has a... peculiar streak. No, no, I don't mean a bad temper... *sigh* Let's just say she reminds me more of Serval than me."
        },
        {
            "Title": "Eidolon Activation",
            "Voice": "The Silvermane Guards stand ready to defend Belobog."
        },
        {
            "Title": "Character Ascension",
            "Voice": "One bridgehead at a time."
        },
        {
            "Title": "Max Level Reached",
            "Voice": "Medals of the past won't win the battles of tomorrow."
        },
        {
            "Title": "Trace Activation",
            "Voice": "Essential to a Silvermane Guard's progression."
        },
        {
            "Title": "Added to Team With Pela",
            "Voice": "The troops are counting on your intel, Officer Pela."
        },
        {
            "Title": "Added to Team With Serval",
            "Voice": "Stay alert, sis. This is a different kind of arena."
        },
        {
            "Title": "Added to Team With Lynx",
            "Voice": "Don't run ahead, Lynx."
        },
        {
            "Title": "Added to Team With Bronya",
            "Voice": "I will fight alongside you, Lady Bronya."
        },
        {
            "Title": "Battle Begins: Weakness Break",
            "Voice": "This ends here."
        },
        {
            "Title": "Battle Begins: Danger Alert",
            "Voice": "Strengthen our defenses."
        },
        {
            "Title": "Turn Begins 1",
            "Voice": "I hope you're prepared."
        },
        {
            "Title": "Turn Begins 2",
            "Voice": "You will know justice."
        },
        {
            "Title": "Turn Idling",
            "Voice": "*Ahem* We have a situation at hand."
        },
        {
            "Title": "Basic ATK",
            "Voice": "The die is cast."
        },
        {
            "Title": "Hit by Light Attack",
            "Voice": "Is that all?"
        },
        {
            "Title": "Hit by Heavy Attack",
            "Voice": "It'll heal."
        },
        {
            "Title": "Ultimate: Activate",
            "Voice": "In the name of Landau."
        },
        {
            "Title": "Ultimate: Unleash",
            "Voice": "Years of cold hardens the will. We shall never fall!"
        },
        {
            "Title": "Talent",
            "Voice": "I'm here to the end."
        },
        {
            "Title": "Downed",
            "Voice": "I... can't..."
        },
        {
            "Title": "Return to Battle",
            "Voice": "I'm still needed."
        },
        {
            "Title": "Health Recovery",
            "Voice": "You have my gratitude."
        },
        {
            "Title": "Technique",
            "Voice": "I'm with you."
        },
        {
            "Title": "Battle Won",
            "Voice": "We caught them unawares."
        },
        {
            "Title": "Treasure Opening 1",
            "Voice": "A little goes a long way."
        },
        {
            "Title": "Treasure Opening 2",
            "Voice": "Allocate these resources appropriately."
        },
        {
            "Title": "Precious Treasure Opening",
            "Voice": "We should put these to good use."
        },
        {
            "Title": "Successful Puzzle-Solving 1",
            "Voice": "Well done."
        },
        {
            "Title": "Successful Puzzle-Solving 2",
            "Voice": "Practice makes perfect."
        },
        {
            "Title": "Enemy Target Found",
            "Voice": "Seize the initiative."
        },
        {
            "Title": "Returning to Town",
            "Voice": "If we're not on patrol, we should get some rest."
        }
    ]
}

var _notes_ = {
    "1104": []
}

var _adiff_ = {
    "1104": {}
}