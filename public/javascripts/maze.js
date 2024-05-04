$(function () {

    var imgpre = $('#IMGPRE').val()
    document.title = computer_.MiscText.TITLE[lang]

    $('.tls' + lang).css("color", "#df903b");
    $('h3 .title').html(computer_.MiscText.TITLE[lang] + "<color style='font-size: 28px;'><br><b>" + VER_GI + "</b></color>");
    $('h3 .subtitle').html(computer_.MiscText.Subtitle[lang]);
    $('h3 .tlsub').html(computer_.MiscText.Translate_);
    $('h3 .tlsub').hide()
    $('h3 .links').render([
        {
            img: imgpre + 'images/menu.png',
            class: '_menu_'
        },
        {
            img: imgpre + 'images/translate.png',
            class: '_translate_'
        }
    ]);

    var info = [
        [
            {
                "CH": "简介",
                "EN": "Introduction"
            },
            {
                "CH": "通过剧演准备间中的「幻剧之书」，即可开启「幻想真境剧诗」挑战。挑战共有 8 关。",
                "EN": "You can use the Tome of Reveries in the theater prep room to start the Imaginarium Theater challenge. There are 8 stages in the challenge."
            },
            "UI_RoleCombat_BasicRule01"
        ],
        [
            {
                "CH": "关卡分布",
                "EN": "Stages"
            },
            {
                "CH": "第 3 / 6 / 8 关为首领敌人关卡，其他关均为普通关卡。<br>第一关为 90 级，此后缓慢增长，至最后一关 95 级。",
                "EN": "The 3rd, 6th and 8th stages are Boss Stages. The other stages are ordinary stages.<br>The first stage is Lv90, and the level increases gradually, to Lv95 in the final stage."
            },
            "UI_RoleCombat_BasicRule01"
        ],
        [
            {
                "CH": "角色选择",
                "EN": "Selecting Characters"
            },
            {
                "CH": "每期「幻想真境剧诗」会指定 6 名开幕角色。这些角色会在幻想真境剧诗内和提瓦特大陆内会@获得 20% 生命值、攻击力、防御力加成#。<br>进入「幻想真境剧诗」前，须准备：<br>- 6 名开幕角色。如果不持有某角色则必须选择试用。这些角色从挑战开始就在队伍内。<br>- 12 名备用角色。其中 1 名可以选择@好友助战角色#，1 名可选择@特邀角色#，其余至少 10 名必须选择玩家持有的，且为本期指定的 3 种元素属性的角色。",
                "EN": "Every phase of Imaginarium Theater specifies 6 Opening Characters. They will @gain 20% Max HP, ATK and DEF bonus# in the Imaginarium Theater and in the realm of Teyvat.<br>Before entering Imaginarium Theater, you need to choose:<br>- 6 Opening Characters. If you do not have some of them, you must choose the trial version.<br>- 12 Backup Characters. One can be a @Support Character# from a friend. One can be a @Special Invitation Character#. The remaining at least 10 characters must be your own characters of the three fixed Elements specified by each phase."
            },
            "UI_RoleCombat_BasicRule02"
        ],
        [
            {
                "CH": "角色使用",
                "EN": "Using Characters"
            },
            {
                "CH": "进入「幻想真境剧诗」时，队伍中@只有 6 名开幕角色#。每一名角色初始具有 2 点耐力。每关结束后，参加战斗的角色消耗 1 点耐力，并从还未进入队伍的备用角色里@随机选择 1 名加入队伍#。<br>在「幻想真境剧诗」中，可随意使用队伍中的角色当出战角色。",
                "EN": "Upon entering Imaginarium Theater, your team will @only consist of the 6 Opening Characters#. Every character starts with 2 Vigor, and after every stage the characters participating in combat will lose 1 Vigor. @One random character from the Backup Characters# is chosen to join the team.<br>In Imaginarium Theater, you can choose any characters in the team as your active party."
            },
            "UI_RoleCombat_BasicRule03"
        ],
        [
            {
                "CH": "好友助战角色",
                "EN": "Friend Support Character"
            },
            {
                "CH": "可选择一个好友提供的一名角色。每个玩家可以提供至多 7 名角色给自己的好友使用。每个角色累计至多可使用 15 次。",
                "EN": "One character chosen from your friends' provided characters. Each player can provide up to 7 characters and each character can be used at most 15 times."
            }
        ],
        [
            {
                "CH": "特邀角色",
                "EN": "Special Invitation Character"
            },
            {
                "CH": "从每期固定的 4 名角色选择一名，不提供试用，若不持有某角色则不可选择。",
                "EN": "Pick one from 4 fixed characters in each phase. There are no trials so if you do not have a character you cannot pick them."
            }
        ],
        [
            {
                "CH": "关卡规则",
                "EN": "Stage Rules"
            },
            {
                "CH": "在每一关的战斗前，关卡会随机提供多种事件供玩家选择。可以选择至多一个事件再进行战斗，也可以直接进行战斗。<br>选择事件需要消耗积分。完成战斗会获得积分。玩家可选择不同难度的战斗，获得的积分数量也不同。<br>在战斗中完成额外挑战，可以获得额外的积分，例如：累计造成40次雷元素伤害。",
                "EN": "Before the battle in each stage, you can choose 1 Event from a list of randomly generated Events. You can also go into battle without choosing an Event.<br>Choosing Events consumes Points. Completing battles reward Points. You can choose different difficulties for the battles and will be rewarded with different amounts of Points. Completing Extra Challenges in battle will reward extra Points. Example: Deal Electro DMG 40 times in this battle."
            }
        ],
        [
            {
                "CH": "积分和星星",
                "EN": "Points and Stars"
            },
            {
                "CH": "关卡战斗本身没有限时。如果在限定时间内完成，则会取得「完美演出」，并获得 1 颗星。每一关完美演出的时间限制都介于 75s~90s 之间。通关时持有的星越多，获得的奖励就越丰厚。",
                "EN": "There is no time limit for simply clearing a stage. However, if battles are completed within limited time, \"Perfect Performance\" is achieved and you will gain a Star. The Perfect Performance time limit of every stage is between 75s and 90s.<br>After finishing, the more Stars you have the more rewards you will get. "
            }
        ],
        [
            {
                "CH": "关卡事件",
                "EN": "Stage Events"
            },
            {
                "CH": "事件的效果有很多种，例如：<br>伙伴事件 - 选择 1 名不在队伍内的备用角色，加入队伍。<br>奇妙助益 - 为队伍提供战斗增益。<br>神秘收获 - 可能是增益，也可能是不好的东西。",
                "EN": "There are many Events, such as:<br>Companion Events - Choose a character in Backup to join your team.<br>Buffs - Provide buffs to your team in combat.<br>Mysteries - Could be buffs, could be bad things."
            },
            "UI_RoleCombat_EventRule01"
        ],
        [
            {
                "CH": "关卡战斗",
                "EN": "Stage Battles"
            },
            {
                "CH": "有些战斗需要击败所有敌人，而有些则需要守护秘境镇石不被敌人击破。<br>每个关卡的战斗都会配有一些随机的舞台效果，例如：<br>- 挑战开始一段时间后，将降下落雷攻击角色。<br>- 挑战开始一段时间后，队伍中所有角色将持续小幅损失生命值。",
                "EN": "Some battles require you to defeat all enemies. Others require you to defend a Domain Monolith.<br>Every stage will have some random Stage Effects, such as:<br>- A period of time after the challenge begins, thunder will descend and strike your characters.<br>- A period of time after the challenge begins, all party members will continuously lose small amounts of HP."
            },
            "UI_RoleCombat_EventRule02"
        ],
        [
            {
                "CH": "奖励",
                "EN": "Rewards"
            },
            {
                "CH": "@首次通关「幻想真境剧诗」，获得 1100 原石。#<br>每期@通关可获得 620 原石#。<br>完成第 3 关后，可兑换特定角色的「表演诀窍」。",
                "EN": "@Clearing Imaginarium Theater for the first time rewards 1100 Primogems.#<br>In each phase, @620 Primogems is awarded for clearing#.<br>After completing stage 3, you can exchange Thespian Tricks for certain characters."
            },
            "UI_RoleCombat_BasicRule04"
        ],
        [
            {
                "CH": "表演诀窍",
                "EN": "Thespian Tricks"
            },
            {
                "CH": "「表演诀窍」是特定角色的特殊动作，可在角色拍照界面使用。<br><b>@4.7 表演诀窍角色：#重云、神里绫人、琴、香菱、诺艾尔、雷电将军</b>",
                "EN": "Thespian Tricks are special poses of characters that can be used when taking photographs.<br><b>@4.7 Thespian Tricks characters: #Chongyun, Ayato, Jean, Xiangling, Noelle, Raiden Shogun</b>"
            },
            "UI_RoleCombat_PoseShop"
        ]
    ]

    let script_computer = document.createElement('script')
    script_computer.src = '/gi/' + lang3 + '/maze.js'
    document.head.append(script_computer)
    script_computer.onload = begin

    function begin() {

        $('container').render({
            template: {
                div: [
                    {
                        p: computer_.MiscText.Maze_Name[lang3],
                        style: {
                            'text-align': 'center',
                            'font-weight': 'bold',
                            'font-size': '1.6em',
                            'margin-bottom': '10px',
                        }
                    },
                    {
                        section: [
                            {
                                schedule: computer_.MiscText.Maze_S[0][lang],
                                event: {
                                    click: renderOverall
                                },
                                class: 'active'
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[1][lang],
                                event: {
                                    click: renderTut
                                }
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[2][lang],
                                event: {
                                    click: renderFX
                                }
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[3][lang],
                                event: {
                                    click: renderEvent
                                }
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[4][lang],
                                event: {
                                    click: renderBlessing
                                }
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[5][lang],
                                event: {
                                    click: renderSlip
                                }
                            },
                            {
                                schedule: computer_.MiscText.Maze_S[6][lang],
                                event: {
                                    click: renderBGM
                                }
                            }
                        ],
                        class: 'typ'
                    },
                    {
                        div: '',
                        class: 'blessing_card_area'
                    }
                ],
                class: 'content'
            }
        })

        $('body').addClass('bg')

        renderOverall()

    }

    $('body').on('click', 'schedule', function () {
        $(this).addClass('active')
        $(this).siblings().removeClass('active')
    })

    function renderOverall() {
        plane = _plane[_plane.length - 1]
        overall = _overall[_overall.length - 1]
        $('.blessing_card_area').empty().render({
            template: {
                div: [
                    {
                        p: plane.Ver,
                        style: {
                            'text-align': 'center',
                            'font-weight': 'bold',
                            'font-size': '1.8em',
                            'margin-top': '12px'
                        }
                    },
                    {
                        p: plane.Time,
                        style: {
                            'text-align': 'center',
                            'font-weight': 'bold',
                            'font-size': '1em',
                            'margin-top': '12px'
                        }
                    },
                    {
                        div: {
                            img: imgpre + 'homdgcat-res/Csxylic/[[.]].png',
                            style: {
                                width: '10%',
                                'max-width': '40px',
                                margin: '0px',
                            },
                            a: {
                                loading: 'lazy'
                            },
                            data: plane.Elem
                        },
                        style: {
                            display: 'flex',
                            'justify-content': 'center',
                            'margin': '10px 0'
                        }
                    },
                    {
                        div: [
                            {
                                p: computer_.MiscText.Maze_Opening[lang3],
                                style: {
                                    'text-align': 'center',
                                    'font-weight': 'bold',
                                    'font-size': '1.3em',
                                    'margin-top': '24px'
                                }
                            },
                            {
                                div: {
                                    img: imgpre + 'homdgcat-res/Avatar/[[.]].png',
                                    style: {
                                        width: 'calc(33% - 20px)',
                                        'max-width': '80px',
                                        margin: '10px',
                                    },
                                    a: {
                                        loading: 'lazy'
                                    },
                                    data: overall.Initial
                                },
                                style: {
                                    display: 'flex',
                                    'justify-content': 'center',
                                    'flex-wrap': 'wrap'
                                }
                            },
                        ]
                    },
                    {
                        div: [
                            {
                                p: computer_.MiscText.Maze_Invitation[lang3],
                                style: {
                                    'text-align': 'center',
                                    'font-weight': 'bold',
                                    'font-size': '1.3em',
                                    'margin-top': '24px'
                                }
                            },
                            {
                                div: {
                                    img: imgpre + 'homdgcat-res/Avatar/[[.]].png',
                                    style: {
                                        width: 'calc(33% - 20px)',
                                        'max-width': '80px',
                                        margin: '10px',
                                    },
                                    a: {
                                        loading: 'lazy'
                                    },
                                    data: overall.Invitation
                                },
                                style: {
                                    display: 'flex',
                                    'justify-content': 'center',
                                    'flex-wrap': 'wrap'
                                }
                            },
                        ],
                        style: {
                            'margin-bottom': '10px'
                        }
                    }
                ],
                class: 'card_2'
            },
        })
        plane.Planes.forEach(function (t, i) {
            $('.blessing_card_area').render({
                template: {
                    div: [
                        {
                            p: t.Name,
                            style: {
                                'text-align': 'center',
                                'font-weight': 'bold',
                                'font-size': '1.4em',
                                'margin-top': '18px'
                            }
                        },
                        {
                            div: {
                                div: [
                                    {
                                        p: `[[Name]]`,
                                        style: {
                                            'text-align': 'center',
                                            'font-weight': 'bold',
                                            'font-size': '1.2em',
                                            'margin-top': '12px'
                                        }
                                    },
                                    {
                                        p: `Lv[[Level]] [[Tag]] [[Time]]s`,
                                        style: {
                                            'text-align': 'center',
                                            'font-size': '1em',
                                            'color': '#f2d938',
                                            'margin-top': '12px'
                                        }
                                    },
                                    {
                                        p: `[[Desc]]`,
                                        style: {
                                            'text-align': 'center',
                                            'font-size': '1em',
                                            'margin-top': '12px',
                                            'line-height': '2'
                                        }
                                    },
                                    {
                                        div: function (d) {
                                            d.data.Monsters.forEach(function (u) {
                                                $(d.container).render({
                                                    a: '/gi/monster/' + u,
                                                    t: [
                                                        {
                                                            img: function (d) {
                                                                return imgpre + `homdgcat-res/monster/${_mons[u].Icon}.png`
                                                            },
                                                            style: {
                                                                width: '20%',
                                                                'max-width': '54px'
                                                            }
                                                        },
                                                        {
                                                            div: [
                                                                {
                                                                    p: _mons[u].Name,
                                                                    style: {
                                                                        color: computer_.TextColorLightConfig[_mons[u].Color],
                                                                    }
                                                                },
                                                                {
                                                                    p: function (k) {
                                                                        return '<b>' + (_mons[u].HP * (computer_.LevelCurves[d.data.Level][_mons[u].HPCurve]) * 1.8).toFixed(0) + '</b>'
                                                                    },
                                                                    style: {
                                                                        color: '#dddddd',
                                                                    }
                                                                }
                                                            ],
                                                            style: {
                                                                'max-width': 'calc(100% - min(20%, 54px))',
                                                                display: 'flex',
                                                                'justify-content': 'space-evenly',
                                                                'flex-direction': 'column',
                                                                'padding-left': '10px'
                                                            }
                                                        }
                                                    ],
                                                    style: {
                                                        display: 'flex',
                                                        'margin-bottom': '10px',
                                                        'justify-content': 'center',
                                                    },
                                                    attr: {
                                                        target: '_blank'
                                                    },
                                                })
                                            })
                                        },
                                    }
                                ],
                                data: t.Chambers,
                                class: 'card_3'
                            },
                            style: {
                                display: 'flex',
                                'justify-content': 'space-evenly',
                                'margin': '0px 0 -10px',
                                'flex-wrap': 'wrap'
                            }
                        }
                    ],
                    class: 'card_2'
                }
            })
        })
    }

    function renderTut() {
        $('.blessing_card_area').empty().render({
            template: {
                div: [
                    {
                        div: {
                            img: function (d) {
                                return imgpre + `images/maze/${d.data[2]}.png`
                            },
                            style: {
                                width: '100%',
                                'max-width': '450px',
                            },
                        },
                        class: 'image',
                        style: {
                            display: 'flex',
                            'justify-content': 'center'
                        },
                        when: function (d) {
                            return d.data[2] != undefined
                        }
                    },
                    {
                        div: function (d) {
                            return d.data[0][lang]
                        },
                        class: 'name'
                    },
                    {
                        div: function (d) {
                            return d.data[1][lang].replaceAll("#", "</color>").replaceAll("@", "<color style='color:#f29e38'>")
                        },
                        class: 'desc'
                    }
                ],
                class: 'card'
            },
            data: info
        })
    }

    function renderBlessing() {
        $('.blessing_card_area').empty().render({
            template: {
                div: [
                    {
                        p: {
                            img: imgpre + `images/maze/[[Icon]].png`,
                            style: {
                                'width': '50px',
                            }
                        },
                        style: {
                            'text-align':'center'
                        }
                    },
                    {
                        div: `[[Name]]`,
                        class: 'name'
                    },
                    {
                        div: `[[Desc2]]`,
                        class: 'desc'
                    }
                ],
                class: 'card'
            },
            data: _blessings
        })
    }

    function renderEvent() {
        $('.blessing_card_area').empty().render({
            template: {
                div: [
                    {
                        p: {
                            img: imgpre + `images/maze/[[Icon]].png`,
                            style: {
                                'width': '100px',
                            }
                        },
                        style: {
                            'text-align':'center'
                        }
                    },
                    {
                        div: `[[Name]]`,
                        class: 'name'
                    },
                    {
                        div: `[[Desc]]`,
                        class: 'desc'
                    }
                ],
                class: 'card'
            },
            data: _events
        })
    }

    function renderFX() {
        $('.blessing_card_area').empty()
        _effects.forEach(function (v, i) {
            var u = _effects[_effects.length - 1 - i]
            $('.blessing_card_area').render({
                template: {
                    div: [
                        {
                            p: {
                                img: imgpre + `images/maze/${u.Icon}.png`,
                                style: {
                                    'width': '50px',
                                }
                            },
                            style: {
                                'text-align':'center'
                            }
                        },
                        {
                            div: u.Name,
                            class: 'name'
                        },
                        {
                            div: u.Desc,
                            class: 'desc'
                        }
                    ],
                    class: 'card'
                }
            })
        })
    }

    function renderSlip() {
        $('.blessing_card_area').empty().render({
            template: {
                div: [
                    {
                        div: `[[Name]]`,
                        class: 'name'
                    },
                    {
                        div: `[[Desc]]`,
                        class: 'desc'
                    }
                ],
                class: 'card'
            },
            data: _slips
        })
    }

    function renderBGM() {
        $('.blessing_card_area').empty().render({
            template: {
                div: function (d) {
                    _bgm.forEach(function (u, i) {
                        $(d.container).render({
                            div: u._id + '. ' + u.Name,
                            class: 'name',
                            style: {
                                margin: '20px 0'
                            }
                        })
                    })
                },
                class: 'card_2'
            }
        })
    }

})