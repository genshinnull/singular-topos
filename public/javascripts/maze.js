$(function () {

    var imgpre = $('#IMGPRE').val()
    document.title = computer_.MiscText.TITLE[lang]

    $('.tls' + lang).css("color", "#df903b");
    $('h3 .title').html(computer_.MiscText.Title[lang] + "<color style='font-size: 28px;'><br><b>" + VER_GI + "</b></color>");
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

    var head = {
        "CH": "幻想真境剧诗",
        "EN": "Imaginarium Theater",
    }

    var head_2 = {
        "CH": "更多信息敬请期待",
        "EN": "More Info Coming Soon",
    }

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
            0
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
            1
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
            2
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
            3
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
            8
        ],
        [
            {
                "CH": "关卡战斗",
                "EN": "Stage Battles"
            },
            {
                "CH": "有些战斗需要击败所有敌人，而有些则需要守护秘境镇石不被敌人击破。<br>每个关卡的战斗都会配有一些随机的舞台效果，例如：<br>- 本次战斗的精英敌人带有等离子场，角色距离较远时会受到雷元素真实伤害.<br>- 挑战开始后，会生成移动的水元素领域，为其中的角色施加水元素附着。",
                "EN": "Some battles require you to defeat all enemies. Others require you to defend a Domain Monolith.<br>Every stage will have some random Stage Effects, such as:<br>- The elite enemy in this battle has Plasma Field, dealing Electro DMG to characters who are far away.<br>- After the battle starts, several Hydro Fields will appear, applying Hydro ao characters within."
            },
            9
        ],
        [
            {
                "CH": "奖励",
                "EN": "Rewards"
            },
            {
                "CH": "@首次通关「幻想真境剧诗」，获得 1100 原石。#<br>每期会根据取得的最高星数获得原石奖励，@8 星可获得 620 原石#。<br>完成第 3 关后，可兑换特定角色的「表演诀窍」。",
                "EN": "@Completing Imaginarium Theater for the first time rewards 1100 Primogems.#<br>In each phase, Primogems will be rewarded according to the maximum number of Stars gained: @8 Stars will give 620 Primogems#.<br>After completing stage 3, you can exchange Thespian Tricks for certain characters."
            },
            10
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
            11
        ]
    ]

    begin()

    function begin() {

        $('container').render({
            div: [
                {
                    p: head[lang],
                    style: {
                        'font-size': '2.2em',
                        'text-align': 'center',
                        'margin-top': '8px',
                        'margin-bottom': '15px',
                        'font-weight': 'bold'
                    }
                },
                {
                    p: head_2[lang],
                    style: {
                        'font-size': '1.4em',
                        'text-align': 'center',
                        'margin-top': '8px',
                        'margin-bottom': '15px',
                        'font-weight': 'bold',
                        'color': '#cc4400'
                    }
                },
                {
                    div: {
                        div: [
                            {
                                img: function (d) {
                                    return imgpre + `images/it/${d.data[2]}.jpg`
                                },
                                class: 'image',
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
                        class: 'card',
                        data: info
                    },
                    class: 'blessing_card_area'
                }
            ],
            class: 'content'
        })

        $('body').addClass('bg')

    }

})