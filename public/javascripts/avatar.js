$(function () {

    ICON_NOT_SHOW = []

    _AvatarDataConfig = {}
    _AvatarSkillPConfig = {}
    _AvatarAttackConfig = {}

    _AvatarFetterConfig = {}
    _AvatarCostumeConfig = {}
    _AvatarTeapotTalkList = {}
    _AvatarTeapotTalk = {}
    acs_cache = {}

    _WeaponAffixPConfig = {}
    weapon_story_cache = {}

    relic_story_cache = {}

    var this_ver_ = ""
    var pop_ver = ""
    var ou1;
    var ou2;
    var showtop = 0
    var owl = 0

    var avid = $('#AVID').val()
    if (!avid && window.location.hash) avid = window.location.hash.replace('#_', '')
    if (window.location.hash) window.location.hash = ''
    $('h3 .tlsub').html(computer_.MiscText.Translate_.replaceAll("'>", `${window.location.hash}'>`));
    var imgpre = $('#IMGPRE').val()
    document.title = computer_.MiscText.TITLE[lang]
    var isp = 0
    var is_calc = 1
    var current_name = ""
    var current_type = ""
    var cur_weapon_affix_id = 0
    var cur_story_ver = 0
    var toggle_story = 0
    var cur_wpn = {}
    var cur_skill = {}
    var click_cd = 0
    var cur_relic = {}
    var talk_need_init = 0
    var cur_avatar = {}
    var cur_tnext = []
    var talk_state = 0
    var easymode = 0
    colors = {
        "Fire": "#FF9999",
        "Water": "#80C0FF",
        "Elec": "#FFACFF",
        "Ice": "#99FFFF",
        "Grass": "#99FF88",
        "Wind": "#80FFD7",
        "Rock": "#FFE699",
        "Grey": ""
    }
    var opt = [
        {
            "CH": {
                "无": 0
            },
            "EN": {
                "None": 0
            }
        },
        {
            "CH": {
                "故事1": 0,
            },
            "EN": {
                "Story 1": 0,
            }
        },
        {
            "CH": {
                "故事1": 0,
                "故事2": 1,
            },
            "EN": {
                "Story 1": 0,
                "Story 2": 1,
            }
        }
    ]

    var weapon_asc = {
        0: ["OtherRealm", 0],
        114004: ["Mondstadt", 1],
        114008: ["Mondstadt", 2],
        114012: ["Mondstadt", 3],
        114016: ["Liyue", 1],
        114020: ["Liyue", 2],
        114024: ["Liyue", 3],
        114028: ["Inazuma", 1],
        114032: ["Inazuma", 2],
        114036: ["Inazuma", 3],
        114040: ["Sumeru", 1],
        114044: ["Sumeru", 2],
        114048: ["Sumeru", 3],
        114052: ["Fontaine", 1],
        114056: ["Fontaine", 2],
        114060: ["Fontaine", 3],
    }

    var weapon_rarity = 5

    var cur_avatar_id = 0

    var avatar_stat_ver = 0
    var weapon_stat_ver = 0

    var char_id_list = {}

    var acs_notget = 1

    var rip = 0
    var lws = 0
    var rrp = 0

    $('.tls' + lang).css("color", "#df903b");
    $('h3 .title').html(computer_.MiscText.Title[lang] + "<color style='font-size: 28px;'><br><b>" + VER_GI + "</b></color>");
    $('h3 .subtitle').html(computer_.MiscText.Subtitle[lang]);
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

    cl_show = 0 
    if ($("#UPDATE").val()) cl_show = 1
    hn_show = 0

    let script_computer = document.createElement('script')
    script_computer.src = '/gi/' + lang3 + '/avatar.js'
    document.head.append(script_computer)
    script_computer.onload = begin

    loaded_a_1 = []
    loaded_a_2 = []
    loaded_w = []
    loaded_r = []

    var ojb = document.getElementsByClassName("scroller")
    ojb[0].addEventListener("scroll", update)
    begun = 0

    var diffCH = new Diff.Diff()
    diffCH.tokenize = function (v) {
        return v.split(/([^\x00-\x7F×])|(<br>)/)
    }
    var diffEN = new Diff.Diff()
    diffEN.tokenize = function (v) {
        return v.split(/( )|(<br>)/)
    }

    function dif(a, b) {
        var aa = a.replaceAll("color style", "colorstyle")
        var bb = b.replaceAll("color style", "colorstyle")
        if (lang3 == "CH" || lang3 == "JP") {
            return diffCH.diff(aa, bb)
        } else {
            return diffEN.diff(aa, bb)
        }
    }

    function begin() {

        begun = 1

        $.session.set('AvatarInfoConfig', JSON.stringify(__AvatarInfoConfig))

        this_ver_ = __AvatarInfoConfig[0].Note
        pop_ver = " " + this_ver_

        _VS = __AvatarInfoConfig[0].VS
        console.log(_VS)

        _NA = __AvatarInfoConfig[0].NA
        _NW = __AvatarInfoConfig[0].NW

        $('container').render({
            template: [
                {
                    div: [
                        {
                            section: [
                                {
                                    schedule: computer_.MiscText.Changelog[lang2],
                                    click: function (p) {
                                        hn_show = 0
                                        $('.hn_all').hide()
                                        $('.hn_schedule').css('background-color', "#fff")
                                        $('.hn_schedule').css('color', "#000")
                                        cl_show = 1 - cl_show
                                        if (cl_show) {
                                            $('.cl_all').show()
                                            $('.cl_schedule').css('background-color', "#27363E")
                                            $('.cl_schedule').css('color', "#ddd")
                                            renderCL($('.changelog select').val())
                                        } else {
                                            $('.cl_all').hide()
                                            $('.cl_schedule').css('background-color', "#fff")
                                            $('.cl_schedule').css('color', "#000")
                                        }
                                    },
                                    style: {
                                        width: 'max-content',
                                        padding: '10px 20px',
                                        'font-weight': 'bold',
                                        border: '2px solid #df903b',
                                        'background-color': cl_show ? '#27363E' : '#fff',
                                        'color': cl_show ? '#ddd' : '#000',
                                    },
                                    class: 'cl_schedule'
                                },
                                {
                                    schedule: computer_.MiscText.Avatar_Data_Other[lang2],
                                    click: function (p) {
                                        cl_show = 0
                                        $('.cl_all').hide()
                                        $('.cl_schedule').css('background-color', "#fff")
                                        $('.cl_schedule').css('color', "#000")
                                        hn_show = 1 - hn_show
                                        if (hn_show) {
                                            $('.hn_all').show()
                                            $('.hn_schedule').css('background-color', "#27363E")
                                            $('.hn_schedule').css('color', "#ddd")
                                            renderHN()
                                        } else {
                                            $('.hn_all').hide()
                                            $('.hn_schedule').css('background-color', "#fff")
                                            $('.hn_schedule').css('color', "#000")
                                        }
                                    },
                                    style: {
                                        width: 'max-content',
                                        padding: '10px 20px',
                                        'font-weight': 'bold',
                                        border: '2px solid #df903b',
                                        'background-color': hn_show ? '#27363E' : '#fff',
                                        'color': hn_show ? '#ddd' : '#000',
                                    },
                                    class: 'hn_schedule'
                                },
                            ],
                            class: 'cl'
                        },
                        {
                            div: [
                                {
                                    div: {
                                        select: '',
                                        options: clvers(_VS, 1)[0],
                                        style: {
                                            border: '2px solid black',
                                            'border-radius': '5px'
                                        }
                                    },
                                    class: 'changelog'
                                },
                                {
                                    div: [],
                                    class: 'cl_data',
                                }
                            ],
                            class: 'cl_all',
                            style: {
                                display: cl_show ? '' : 'none'
                            }
                        },
                        {
                            div: [
                                {
                                    div: [],
                                    class: 'hn_data',
                                }
                            ],
                            class: 'hn_all',
                            style: {
                                display: hn_show ? '' : 'none'
                            }
                        },
                        {
                            hr: '',
                            style: {
                                margin: '20px 0px',
                            }
                        },
                        {
                            section: [
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Avatar/UI_AvatarIcon_KeqingCostumeFeather.png'
                                    },
                                    click: function (p) {
                                        $('.common-area-2').hide()
                                        $('.common-area').show()
                                    },
                                    class: 'active'
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Weapon/UI_EquipIcon_Sword_Blunt.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popWeapon(0)
                                        o = 0
                                    },
                                    a: {
                                        'data-id': 5
                                    }
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Weapon/UI_EquipIcon_Claymore_Oyaji.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popWeapon(1)
                                        o = 1
                                    },
                                    a: {
                                        'data-id': 1
                                    }
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Weapon/UI_EquipIcon_Catalyst_Apprentice.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popWeapon(2)
                                        o = 2
                                    },
                                    a: {
                                        'data-id': 2
                                    }
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Weapon/UI_EquipIcon_Pole_Rod.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popWeapon(3)
                                        o = 3
                                    },
                                    a: {
                                        'data-id': 3
                                    }
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Weapon/UI_EquipIcon_Bow_Hunters.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popWeapon(4)
                                        o = 4
                                    },
                                    a: {
                                        'data-id': 4
                                    }
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'homdgcat-res/Relic/UI_RelicIcon_10009_4.png'
                                    },
                                    click: function (p) {
                                        $('.common-area').hide()
                                        $('.common-area-2').empty().show()
                                        popRelic()
                                    }
                                },
                            ],
                            class: 'generation'
                        },
                        {
                            hr: '',
                            style: {
                                margin: '20px 0px',
                            }
                        },
                        {
                            div: [
                                {
                                    p: '+',
                                    class: 'showtop',
                                    style: {
                                        color: '#ff0000',
                                        'font-size': '40px',
                                        'margin-top': '-18px',
                                        'margin-bottom': '0px',
                                        'line-height': '38px',
                                    }
                                },
                                {
                                    section: [
                                        {
                                            schedule: computer_.MiscText.Avatar_Sort[0][lang2],
                                            a: {
                                                'data-id': 5,
                                                'class': 'active'
                                            }
                                        },
                                        {
                                            schedule: computer_.MiscText.Avatar_Sort[4][lang2],
                                            a: {
                                                'data-id': 4
                                            }
                                        },
                                        {
                                            schedule: computer_.MiscText.Avatar_Sort[1][lang2],
                                            a: {
                                                'data-id': 1
                                            }
                                        },
                                        {
                                            schedule: computer_.MiscText.Avatar_Sort[2][lang2],
                                            a: {
                                                'data-id': 2
                                            }
                                        },
                                        {
                                            schedule: computer_.MiscText.Avatar_Sort[3][lang2],
                                            a: {
                                                'data-id': 3
                                            }
                                        },
                                    ],
                                    class: 'sort'
                                },
                            ],
                            class: 'common-area'
                        },
                        {
                            div: [],
                            class: 'common-area-2',
                            style: {
                                display: 'none'
                            }
                        }
                    ],
                    class: 'content'
                },
                {
                    divv: '',
                    class: 'content_2',
                    style: {
                        display: 'none'
                    }
                }
            ],
        })

        $('.changelog select').val(clvers(_VS, 1)[1])
        if (cl_show) renderCL($('.changelog select').val())
        if (hn_show) renderHN()

        $('.sort').hide()

        renderContent(0)

        //$('.stat_ver_choose_w').empty().render(SVW(cur_weapon_affix_id))
        //$('select').val(weapon_stat_ver)

        $('body').addClass('bg')

    }

    $('body').on('click', '.generation schedule', function () {
        $(this).siblings('schedule').removeClass('active')
        $(this).addClass('active')
    })

    function renderContent(r) {

        if (r == 0) {
            _AvatarInfoConfig = JSON.parse($.session.get('AvatarInfoConfig'))
        } else if (r == 1) {
            _AvatarInfoConfig.sort(function (a, b) {
                return b.ShowStats.HP - a.ShowStats.HP
            })
        } else if (r == 2) {
            _AvatarInfoConfig.sort(function (a, b) {
                return b.ShowStats.ATK - a.ShowStats.ATK
            })
        } else if (r == 3) {
            _AvatarInfoConfig.sort(function (a, b) {
                return b.ShowStats.DEF - a.ShowStats.DEF
            })
        } else if (r == 4) {
            _AvatarInfoConfig.sort(function (a, b) {
                return b.ShowStats.Norm - a.ShowStats.Norm
            })
        }

        for (var o = 0; o < _AvatarInfoConfig.length; o++) {
            char_id_list[_AvatarInfoConfig[o]._name] = o
        }

        $('.avatar-area').remove()

        if (r == 4) {
            $('.common-area').render({
                div: computer_.MiscText.Avatar_Norm_Title[lang],
                class: 'Norm'
            })
        } else {
            $('.Norm').remove()
        }

        $('.common-area').render({
            div: {
                div: [
                    {
                        p: function (u) {
                            if (u.data.Version == 9.0) return '1.0'
                            return u.data.Version.toString()
                        },
                        style: {
                            'font-weight': 'bold'
                        }
                    },
                    {
                        img: imgpre + `homdgcat-res/Avatar/[[Icon]].png`,
                        class: 'avatar-head',
                        event: {
                            error: function (d) {
                                $(d.sender).hide()
                            }
                        },
                        a: {
                            loading: 'lazy'
                        }
                    },
                    {
                        p: `[[Name]]`,
                        style: {
                            color: function (p) {
                                elem = computer_.ElemNameConfig[p.data.Element]
                                return colors[elem.Color]
                            },
                            'font-weight': 'bold'
                        },
                        class: 'avatar-name'
                    },
                    {
                        p: `[[Title]]`,
                        class: 'avatar-title',
                        when: r == 0
                    },
                    {
                        p: [
                            {
                                span: [
                                    {
                                        img: imgpre + 'homdgcat-res/AvatarSkill/_HP.png',
                                        class: 'avatar-staticon'
                                    },
                                    `[[ShowStats/HP]]`
                                ],
                                class: 'avatar-stat'
                            },
                            {
                                span: [
                                    {
                                        img: imgpre + 'homdgcat-res/AvatarSkill/_ATK.png',
                                        class: 'avatar-staticon'
                                    },
                                    `[[ShowStats/ATK]]`
                                ],
                                class: 'avatar-stat'
                            },
                            {
                                span: [
                                    {
                                        img: imgpre + 'homdgcat-res/AvatarSkill/_DEF.png',
                                        class: 'avatar-staticon'
                                    },
                                    `[[ShowStats/DEF]]`
                                ],
                                class: 'avatar-stat'
                            }
                        ],
                        when: r != 0
                    },
                    {
                        div: [
                            {
                                img: function (p) {
                                    avname = p.data.Element
                                    return imgpre + 'homdgcat-res/Csxylic/' + avname + '.png'
                                },
                                style: {
                                    width: '30%',
                                    'max-width': '48px',
                                    margin: '0px',
                                },
                                a: {
                                    loading: 'lazy'
                                }
                            },
                            {
                                img: function (p) {
                                    avname = computer_.AvatarWeaponConfig[p.data.Weapon].EN
                                    switch (avname) {
                                        case 'Sword': 
                                            var imgp = imgpre + 'homdgcat-res/AvatarSkill/Skill_A_01.png';
                                            break;
                                        case 'Claymore': 
                                            var imgp = imgpre + 'homdgcat-res/AvatarSkill/Skill_A_04.png';
                                            break;
                                        case 'Catalyst': 
                                            var imgp = imgpre + 'homdgcat-res/AvatarSkill/Skill_A_Catalyst_MD.png';
                                            break;
                                        case 'Polearm': 
                                            var imgp = imgpre + 'homdgcat-res/AvatarSkill/Skill_A_03.png';
                                            break;
                                        case 'Bow': 
                                            var imgp = imgpre + 'homdgcat-res/AvatarSkill/Skill_A_02.png';
                                            break;
                                        default: 
                                            var imgp = imgpre + 'homdgcat-res/monster/keq.png';
                                            break;
                                    }
                                    return imgp
                                },
                                style: {
                                    width: '30%',
                                    'max-width': '48px',
                                    margin: '0px',
                                },
                                a: {
                                    loading: 'lazy'
                                }
                            },
                        ],
                        when: r == 0,
                        style: {
                            display: 'flex',
                            'justify-content': 'center',
                            'flex-wrap': 'wrap',
                            'margin-top': '10px',
                            'margin-bottom': '10px'
                        }
                    }
                ],
                class: 'avatar-card hover-shadow',
                data: _AvatarInfoConfig,
                click: startAvatar,
                a: {
                    'data-id': function (d) {
                        return d.data._id
                    },
                }
            },
            class: 'avatar-area'
        })

        if (avid) {
            if (avid == 'update' || avid == 'change') {
                cl_show = 1
                $('.cl_all').show()
                renderCL($('.changelog select').val())
                $('.cl_schedule').css('background-color', "#27363E")
                $('.cl_schedule').css('color', "#ddd")
            }
            var come_id = avid.replaceAll('_', '').replaceAll(' ', '').replaceAll("-", "").replaceAll("'", "").replaceAll("·", "").toUpperCase()
            try {
                if ($("div[data-id='" + come_id + "']").length) {
                    $("div[data-id='" + come_id + "']").click()
                } else if (index_avatar[come_id]) {
                    $("div[data-id='" + index_avatar[come_id] + "']").click()
                }
            } catch (err) {}
            if (index_weapon[come_id] != undefined) {
                renderWeaponInfo(_WeaponConfig[index_weapon[come_id]])
            }
            if (index_relic[come_id] != undefined) {
                doRelic(_RelicConfig[index_relic[come_id]])
            }
            $('#AVID').val('')
        }
        
    }

    function startAvatar(p) {

        cur_avatar_name = p.org_data._name
        cur_avatar_id = p.org_data._id

        if (!loaded_a_1.includes(cur_avatar_name)) {
            let script_computer_2 = document.createElement('script')
            script_computer_2.src = `/gi/${lang3}/Avatar/${cur_avatar_name}_1.js`
            document.head.append(script_computer_2)
            script_computer_2.onload = function () {

                _AvatarDataConfig = {..._AvatarDataConfig, ..._AvatarDataConfig_}
                _AvatarSkillPConfig = {..._AvatarSkillPConfig, ..._AvatarSkillPConfig_}
                _AvatarAttackConfig = {..._AvatarAttackConfig, ..._AvatarAttackConfig_}

                loaded_a_1.push(cur_avatar_name)
                if (!loaded_a_2.includes(cur_avatar_name)) {
                    let script_computer_3 = document.createElement('script')
                    script_computer_3.src = `/gi/${lang3}/Avatar/${cur_avatar_name}_2.js`
                    document.head.append(script_computer_3)
                    script_computer_3.onload = function () {
                        
                        _AvatarFetterConfig = {..._AvatarFetterConfig, ..._AvatarFetterConfig_}
                        _AvatarCostumeConfig = {..._AvatarCostumeConfig, ..._AvatarCostumeConfig_}
                        _AvatarTeapotTalkList = {..._AvatarTeapotTalkList, ..._AvatarTeapotTalkList_}
                        _AvatarTeapotTalk = {..._AvatarTeapotTalk, ..._AvatarTeapotTalk_}
                        acs_cache = {...acs_cache, ...acs_cache_}

                        loaded_a_2.push(cur_avatar_name)
                    }
                }
            }
        } else {
            if (!loaded_a_2.includes(cur_avatar_name)) {
                let script_computer_3 = document.createElement('script')
                script_computer_3.src = `/gi/${lang3}/Avatar/${cur_avatar_name}_2.js`
                document.head.append(script_computer_3)
                script_computer_3.onload = function () {
                    
                    _AvatarFetterConfig = {..._AvatarFetterConfig, ..._AvatarFetterConfig_}
                    _AvatarCostumeConfig = {..._AvatarCostumeConfig, ..._AvatarCostumeConfig_}
                    _AvatarTeapotTalkList = {..._AvatarTeapotTalkList, ..._AvatarTeapotTalkList_}
                    _AvatarTeapotTalk = {..._AvatarTeapotTalk, ..._AvatarTeapotTalk_}
                    acs_cache = {...acs_cache, ...acs_cache_}

                    loaded_a_2.push(cur_avatar_name)
                }
            }
        }

        console.log(cur_avatar_id)
        avatar_stat_ver = p.org_data.Version.substring(3).replace("v", "").replace("V", "")
        if (!avatar_stat_ver.length) avatar_stat_ver = "L"
        is_calc = 1
        talk_state = 0
        $('.content').hide()
        $('.content_2').empty().render({
            data: p.org_data,
            template: [
                {
                    section: {
                        p: computer_.MiscText.Back[lang]
                    },
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_1',
                    },
                },
                {
                    section: [
                        {
                            p: computer_.MiscText.Back[lang]
                        },
                        {
                            closeicon: '✕'
                        }
                    ],
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_2',
                    },
                },
                {
                    section: function (g) {
                        current_name = g.data._name
                        avatar_codename = g.data._name
                        $(g.container).render({
                            data: computer_.MiscText.Avatar_Info_Select,
                            template: {
                                span: `[[${lang2}]]`,
                                a: { 'data-s': `[[${'EN'}]]` },
                                click: function (d) {
                                    if ($(d.sender).hasClass('active')) {
                                        return
                                    }
                                    if (ou1 != undefined) clearInterval(ou1)
                                    if (ou2 != undefined) clearInterval(ou2)
                                    var text = $(d.sender).attr('data-s');
                                    if (text == "Basic Info") {
                                        is_calc = 1
                                    } else {
                                        is_calc = 0
                                    }
                                    $(d.sender).addClass('active').siblings('span').removeClass('active');
                                    renderInfoPre(avatar_codename, text)
                                }
                            }
                        })
                        $(g.container).find('span').eq(0).addClass('active');
                    },
                    class: 'a_select'
                },
                {
                    section: '',
                    class: 'a_data',
                    style: {
                        'justify-content': 'space-evenly',
                        'display': 'flex',
                        'flex-wrap': 'wrap',
                        'margin-bottom': '40px'
                    }
                },
                {
                    section: '',
                    class: 'a_talk',
                    style: {
                        'justify-content': 'space-evenly',
                        'display': 'flex',
                        'flex-wrap': 'wrap',
                        'display': 'none',
                        'margin-bottom': '800px',
                        'margin-top': '-30px'
                    }
                }
            ]
        });
        $('.content_2').show()
        window.location.hash = '_' + cur_avatar_name
        $('h3 .tlsub').html(computer_.MiscText.Translate_.replaceAll("'>", `${window.location.hash}'>`));
        avatar_id = p.org_data._id
        renderInfoPre(p.org_data._name, "Basic Info")
        talk_need_init = 1
        $('.scroller').scrollTop($('h3').height())
    }

    $("body").on("click", ".tlsub", function () {
        if (lang == 'CH') $("a[data-id='EN']").click()
        if (lang == 'EN') $("a[data-id='CN']").click()
    });

    function renderInfoPre(avatar, type) {

        clearInterval(rip)
        $('.lt').hide()

        if ((type == "Battle Skills") || (type == "Passive Skills") || (type == "Constellations") || (type == "Advanced Data") || (type == "HomDGCat's Notes")) {
            if (loaded_a_1.includes(cur_avatar_name)) {
                renderInfo(avatar, type)
            } else {
                $('.lt').show()
                rip = setInterval(function () {
                    if (loaded_a_1.includes(cur_avatar_name)) {
                        $('.lt').hide()
                        renderInfo(avatar, type)
                        clearInterval(rip)
                    }
                }, 200)
            }
        } else if ((type == "Stories") || (type == "Voicelines") || (type == "Teapot Talks")) {
            if (loaded_a_2.includes(cur_avatar_name)) {
                renderInfo(avatar, type)
            } else {
                $('.lt').show()
                rip = setInterval(function () {
                    if (loaded_a_2.includes(cur_avatar_name)) {
                        $('.lt').hide()
                        renderInfo(avatar, type)
                        clearInterval(rip)
                    }
                }, 200)
            }
        } else {
            renderInfo(avatar, type)
        }
    }

    function renderInfo(avatar, type) {
        current_type = type
        $('.a_data').empty().render(renderTemplate(avatar, type))
        if (type == "Teapot Talks") {
            $('.a_talk').show()
        } else {
            $('.a_talk').hide()
        }
        $('.a_data').show();
        $('select').val(avatar_stat_ver)
        if (type == "Track Updates") {
            var clv = clvers(_AvatarSkillPConfig[avatar].Ver, 0)
            $('.cl_choose').render({
                select: '',
                options: clv[0]
            })
            if (clv.length) {
                var need_render = changes_avatar(avatar, clv[1].substring(1, 2), clv[1].substring(0, 1))
                need_render.forEach(function (w) {
                    $('.a_data').render({
                        div: [
                            {
                                div: [
                                    {
                                        img: imgpre + `homdgcat-res/Avatar/UI_AvatarIcon_${avatar}.png`,
                                        class: 'head_left',
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        p: w.N,
                                        class: 'head_right hr_1'
                                    }
                                ],
                                class: 'a_section_head head_withimg'
                            },
                            {
                                div: w.V,
                                class: 'a_section_content '
                            }
                        ],
                        class: 'a_section delete'
                    })
                })
                $('.cl_choose select').val(clv[1])
            }
        }
        $('.skill_lv_input').on('change', function () {
            var now_lv = $(this).val()
            $('div').has(this).next().next().find('.lv').hide()
            $('div').has(this).next().next().find('.lv' + now_lv).show()
        });
        $('.skill_lv_up').on('click', function () {
            $('.skill_lv_input').val(function (index, value) {
                var now_lv = parseInt(value)
                if (now_lv == $('.skill_lv_input').attr('max')) return now_lv
                return now_lv + 1
            })
            $('div').has('.skill_lv_input').next().next().find('.lv').hide()
            $('div').has('.skill_lv_input').next().next().find('.lv' + $('.skill_lv_input').val()).show()
        });
        $('.skill_lv_down').on('click', function () {
            $('.skill_lv_input').val(function (index, value) {
                var now_lv = parseInt(value)
                if (now_lv == 1) return now_lv
                return now_lv - 1
            })
            $('div').has('.skill_lv_input').next().next().find('.lv').hide()
            $('div').has('.skill_lv_input').next().next().find('.lv' + $('.skill_lv_input').val()).show()
        });
    }

    function renderTemplate(avatar, type) {

        var this_avatar = _AvatarInfoConfig[char_id_list[avatar]]
        cur_avatar = this_avatar

        var show_icon = true
        if (ICON_NOT_SHOW.includes(this_avatar._id)) {
            show_icon = false
        }

        var nation = computer_.AvatarNationConfig[this_avatar.Nation]
        var color1 = colors[nation.Color]

        var color0 = colors[this_avatar.Element]
        var avatar_color = "<color style='color:" + color0 + "';><b>"

        if (loaded_a_1.includes(cur_avatar_name)) {
            var skillconfig = _AvatarSkillPConfig[avatar].Ver[avatar_stat_ver] ? _AvatarSkillPConfig[avatar].Ver[avatar_stat_ver] : {
                BattleSkills: [],
                PassiveSkills: [],
                Constellations: []
            }
            var otherdata = _AvatarDataConfig[avatar] ? _AvatarDataConfig[avatar] : {
                BallList: [],
                EndureList: [],
                WindZoneList: [],
                OtherDataList: []
            }
            var damagedata = _AvatarAttackConfig[avatar] ? _AvatarAttackConfig[avatar] : {
                AttackList: []
            }
        }

        if (loaded_a_2.includes(cur_avatar_name)) {
            var fetters = _AvatarFetterConfig[this_avatar.Fetter] ? _AvatarFetterConfig[this_avatar.Fetter] : {
                StoryList: [],
                VoiceList: []
            }
        }

        var temp_2 = {
            div: {
                div: [
                    {
                        p: this_avatar.Name + ' ' + VER_GI,
                        style: {
                            'text-align': 'center',
                            margin: '0px auto 15px',
                            width: '100%',
                            color: color0,
                            'font-weight': 'bold'
                        }
                    },
                    {
                        p: computer_.MiscText.Chart_Subtitle[lang],
                        style: {
                            margin: '-5px auto 5px',
                            'font-size': '14px',
                            'text-align': 'center',
                            'color': '#f29e38',
                            width: '100%',
                            'font-weight': 'normal'
                        }
                    },
                ],
                class: 'a_section_head stat_ver_choose_wrap'
            },
            class: 'a_section'
        }

        var hr_ = {
            hr: '',
            style: {
                'width': '100%',
                'height': '1px',
                'background-color': '#27363E',
                'margin-top': '10px',
                'margin-bottom': '10px'
            }
        }

        if (type == "Basic Info") {
            dr = {
                "Basic Info": {
                    data: this_avatar,
                    template: [
                        {
                            div: [
                                {
                                    div: {
                                        p: function (k) {
                                            return k.data.Name + (lang == "CH" ? " · " : " - ") + k.data.Title.replace("<br>", " / ")
                                        },
                                        style: {
                                            'text-align': 'center',
                                            'position': 'relative',
                                            'top': '9px',
                                        }
                                    },
                                    class: 'a_section_head',
                                    style: {
                                        color: color0
                                    }
                                },
                                {
                                    div: [
                                        {
                                            p: function (k) {
                                                return (k.data.Grade == 5) ? '★ ★ ★ ★ ★' : '★ ★ ★ ★'
                                            },
                                            style: {
                                                width: '100%',
                                                'text-align': 'center',
                                                'font-size': '20px'
                                            }
                                        },
                                        {
                                            img: function (k) {
                                                return imgpre + 'homdgcat-res/Gacha/' + k.data.Icon.replace("AvatarIcon", "Gacha_AvatarImg") + '.png'
                                            },
                                            class: 'gacha',
                                            when: function (k) {
                                                return k.data.Icon && !k.data.Icon.includes("Player")
                                            },
                                            event: {
                                                error: function (d) {
                                                    $(d.sender).hide()
                                                }
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return k.data.Desc
                                            },
                                            style: {
                                                'margin': '10px 0',
                                                'text-align': 'center'
                                            }
                                        },
                                        {
                                            div: [
                                                {
                                                    div: [
                                                        {
                                                            img: imgpre + 'homdgcat-res/Abyss/_HP.png'
                                                        },
                                                        {
                                                            span: function (k) {
                                                                return k.data.ShowStats.HP
                                                            }
                                                        }
                                                    ],
                                                    class: 'addprop'
                                                },
                                                {
                                                    div: [
                                                        {
                                                            img: imgpre + 'homdgcat-res/Abyss/_ATK.png'
                                                        },
                                                        {
                                                            span: function (k) {
                                                                return k.data.ShowStats.ATK
                                                            }
                                                        }
                                                    ],
                                                    class: 'addprop'
                                                },
                                                {
                                                    div: [
                                                        {
                                                            img: imgpre + 'homdgcat-res/Abyss/_DEF.png'
                                                        },
                                                        {
                                                            span: function (k) {
                                                                var custominfo_ = computer_.AvatarCustomPromoteConfig[this_avatar.CustomPromote]
                                                                var customcalc_ = this_avatar.ShowStats.Custom
                                                                var customshow_ = avatar_color + "+" + ((custominfo_.ShowType == "p") ? ((customcalc_ * 100).toFixed(1) + "%") : customcalc_.toFixed(1)) + "</b></color>"
                                                                return k.data.ShowStats.DEF + '&nbsp;&nbsp;&nbsp;' + custominfo_.Text[lang3] + ' ' + customshow_
                                                            }
                                                        }
                                                    ],
                                                    class: 'addprop'
                                                },
                                            ],
                                            class: 'mon_head',
                                        },
                                    ],
                                    class: 'a_section_content',
                                    style: {
                                        'overflow': 'hidden'
                                    }
                                },
                            ],
                            class: 'a_section'
                        },
                        {
                            div: {
                                div: [
                                    {
                                        div: [
                                            {
                                                div: [
                                                    {
                                                        a: function (k) {
                                                            return '/gi/monster/' + k.data.CommonMat + '?level=93'
                                                        },
                                                        t: [
                                                            {
                                                                img: function (k) {
                                                                    var mat = k.data.Pics[0]
                                                                    if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                    return imgpre + "homdgcat-res/monster/" + mat + ".png"
                                                                },
                                                                style: {
                                                                    'margin-right': '10px'
                                                                },
                                                                event: {
                                                                    error: function (d) {
                                                                        $(d.sender).hide()
                                                                    }
                                                                }
                                                            },
                                                        ],
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        a: function (k) {
                                                            return '/gi/item/' + k.data.CommonMatt + '?lang=' + lang3
                                                        },
                                                        t: {
                                                            img: function (k) {
                                                                var mat = _MaterialConfig[k.data.CommonMatt]
                                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                                            },
                                                            class: 'img_2',
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        p: function (k) {
                                                            var mat = _MaterialConfig[k.data.CommonMatt]
                                                            if (!mat) return ""
                                                            if (!mat.Text) return ""
                                                            return mat.Text + '<br>x36 / x96 / x129'
                                                        }
                                                    }
                                                ],
                                                class: 'avatar_mat'
                                            },
                                            {
                                                div: [
                                                    {
                                                        a: function (k) {
                                                            return '/gi/item/' + k.data.SpecialityMat + '?lang=' + lang3
                                                        },
                                                        t: {
                                                            img: function (k) {
                                                                var mat = _MaterialConfig[k.data.SpecialityMat]
                                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                                            },
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        p: function (k) {
                                                            var mat = _MaterialConfig[k.data.SpecialityMat]
                                                            if (!mat) return ""
                                                            if (!mat.Text) return ""
                                                            return mat.Text + '<br>x168'
                                                        }
                                                    }
                                                ],
                                                class: 'avatar_mat avatar_mat_1',
                                                a: {
                                                    'data-id': function (k) {
                                                        return k.data.SpecialityMat
                                                    }
                                                }
                                            },
                                            {
                                                div: [
                                                    {
                                                        a: function (k) {
                                                            return '/gi/monster/' + k.data.BossMat + '?level=93'
                                                        },
                                                        t: [
                                                            {
                                                                img: function (k) {
                                                                    return imgpre + "homdgcat-res/monster/" + k.data.Pics[1] + ".png"
                                                                },
                                                                style: {
                                                                    'margin-right': '10px'
                                                                },
                                                                event: {
                                                                    error: function (d) {
                                                                        $(d.sender).hide()
                                                                    }
                                                                }
                                                            },
                                                        ],
                                                        when: function (k) {
                                                            var mat = _MaterialConfig[k.data.AscMat]
                                                            if (!mat) return false
                                                            if (!mat.Icon) return false
                                                            return true
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        a: function (k) {
                                                            return '/gi/item/' + k.data.AscMat + '?lang=' + lang3
                                                        },
                                                        t: {
                                                            img: function (k) {
                                                                var mat = _MaterialConfig[k.data.AscMat]
                                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                                            },
                                                            class: 'img_2',
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        p: function (k) {
                                                            var mat = _MaterialConfig[k.data.AscMat]
                                                            if (!mat) return ""
                                                            if (!mat.Text) return ""
                                                            return mat.Text + '<br>x46'
                                                        }
                                                    }
                                                ],
                                                class: 'avatar_mat avatar_mat_2',
                                                a: {
                                                    'data-id': function (k) {
                                                        return k.data.AscMat
                                                    }
                                                }
                                            },
                                            {
                                                div: [
                                                    {
                                                        a: function (k) {
                                                            return '/gi/item/' + k.data.TalentMatt + '?lang=' + lang3
                                                        },
                                                        t: {
                                                            img: function (k) {
                                                                var mat = _MaterialConfig[k.data.TalentMatt]
                                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                                            },
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        p: function (k) {
                                                            var mat = _MaterialConfig[k.data.TalentMatt]
                                                            if (!mat) return ""
                                                            if (!mat.Text) return ""
                                                            return mat.Text.split("<br>")[0] + '<br>x9 / x63 / x114'
                                                        }
                                                    }
                                                ],
                                                class: 'avatar_mat avatar_mat_1',
                                                a: {
                                                    'data-id': function (k) {
                                                        return k.data.TalentMatt
                                                    }
                                                }
                                            },
                                            {
                                                div: [
                                                    {
                                                        a: function (k) {
                                                            if (k.data.WeeklyMat == 90201) return '/gi/monster/' + k.data.WeeklyMat + '?level=94'
                                                            return '/gi/monster/' + k.data.WeeklyMat + '?level=90'
                                                        },
                                                        t: [
                                                            {
                                                                img: function (k) {
                                                                    return imgpre + "homdgcat-res/monster/" + k.data.Pics[2] + ".png"
                                                                },
                                                                style: {
                                                                    'margin-right': '10px'
                                                                },
                                                                event: {
                                                                    error: function (d) {
                                                                        $(d.sender).hide()
                                                                    }
                                                                }
                                                            }
                                                        ],
                                                        when: function (k) {
                                                            var mat = _MaterialConfig[k.data.AscMat]
                                                            if (!mat) return false
                                                            if (!mat.Icon) return false
                                                            return true
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        a: function (k) {
                                                            return '/gi/item/' + k.data.WeekMat + '?lang=' + lang3
                                                        },
                                                        t: 
                                                        {
                                                            img: function (k) {
                                                                var mat = _MaterialConfig[k.data.WeekMat]
                                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                                            },
                                                            class: 'img_2',
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        attr: { target: '_blank' },
                                                        class: 'mat_a'
                                                    },
                                                    {
                                                        p: function (k) {
                                                            var mat = _MaterialConfig[k.data.WeekMat]
                                                            if (!mat) return ""
                                                            if (!mat.Text) return ""
                                                            return mat.Text + '<br>x18'
                                                        }
                                                    }
                                                ],
                                                class: 'avatar_mat avatar_mat_2',
                                                a: {
                                                    'data-id': function (k) {
                                                        return k.data.WeekMat
                                                    }
                                                }
                                            }
                                        ],
                                        style: {
                                            display: 'flex',
                                            'justify-content': 'space-evenly',
                                            'flex-wrap': 'wrap',
                                        }
                                    },
                                ],
                                class: 'a_section_content',
                                style: {
                                    overflow: 'hidden',
                                    margin: '5px'
                                }
                            },
                            class: 'a_section'
                        },
                        {
                            div: [
                                {
                                    div: function (d) {
                                        $(d.container).render({
                                            p: '???'
                                        })
                                        var quq = setInterval(function () {
                                            if (loaded_a_2.includes(this_avatar._name)) {
                                                if (_AvatarCostumeConfig[this_avatar._id].Namecard) {
                                                    $(d.container).empty().render({
                                                        p: _AvatarCostumeConfig[this_avatar._id].Namecard.Name
                                                    })
                                                }
                                                clearInterval(quq)
                                            }
                                        }, 400)
                                    },
                                    class: 'a_section_head',
                                    style: {
                                        color: color0
                                    }
                                },
                                {
                                    div: function (d) {
                                        var quq = setInterval(function () {
                                            if (loaded_a_2.includes(this_avatar._name)) {
                                                if (_AvatarCostumeConfig[this_avatar._id].Namecard) {
                                                    $(d.container).render([
                                                        {
                                                            img: imgpre + 'homdgcat-res/Avatar/' + _AvatarCostumeConfig[this_avatar._id].Namecard.Pic + '.png',
                                                            class: 'namecard',
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            },
                                                            a: {
                                                                loading: 'lazy'
                                                            }
                                                        },
                                                        {
                                                            p: _AvatarCostumeConfig[this_avatar._id].Namecard.Desc,
                                                            style: {
                                                                'margin': '10px 0'
                                                            }
                                                        }
                                                    ])
                                                }
                                                clearInterval(quq)
                                            }
                                        }, 400)
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section',
                        },
                        {
                            div: [
                                {
                                    div: function (d) {
                                        $(d.container).render({
                                            p: '???'
                                        })
                                        var quq = setInterval(function () {
                                            if (loaded_a_2.includes(this_avatar._name)) {
                                                if (_AvatarCostumeConfig[this_avatar._id].Dish) {
                                                    var dish = _AvatarCostumeConfig[this_avatar._id].Dish
                                                    $(d.container).empty().render({
                                                        p: dish.Name + ` 🔗`,
                                                        event: {
                                                            click: function () {
                                                                window.open(`/gi/item/${dish.JD}`)
                                                            }
                                                        },
                                                        style: {
                                                            cursor: 'pointer'
                                                        }
                                                    })
                                                }
                                                clearInterval(quq)
                                            }
                                        }, 400)
                                    },
                                    class: 'a_section_head',
                                    style: {
                                        color: color0
                                    }
                                },
                                {
                                    div: function (d) {
                                        var quq = setInterval(function () {
                                            if (loaded_a_2.includes(this_avatar._name)) {
                                                if (_AvatarCostumeConfig[this_avatar._id].Dish) {
                                                    var dish = _AvatarCostumeConfig[this_avatar._id].Dish
                                                    $(d.container).render({
                                                        template: [
                                                            {
                                                                img: imgpre + 'homdgcat-res/Mat/UI_ItemIcon_' + dish.ID + '.png',
                                                                class: 'avatar_costume_img',
                                                                event: {
                                                                    error: function (d) {
                                                                        $(d.sender).hide()
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                p: dish.Desc
                                                            },
                                                            {
                                                                div: function (k) {
                                                                    for (const [t, n] of Object.entries(dish.Recipe)) {
                                                                        $(k.container).render({
                                                                            div: [
                                                                                {
                                                                                    img: imgpre + 'homdgcat-res/Mat/UI_ItemIcon_' + t + '.png',
                                                                                    event: {
                                                                                        error: function (d) {
                                                                                            $(d.sender).hide()
                                                                                        }
                                                                                    }
                                                                                },
                                                                                {
                                                                                    span: n.toString(),
                                                                                    style: {
                                                                                        position: 'absolute',
                                                                                        right: '0',
                                                                                        bottom: '0',
                                                                                        'font-weight': 'bold'
                                                                                    }
                                                                                }
                                                                            ],
                                                                            class: 'avatar_mat',
                                                                            style: {
                                                                                width: 'max-content',
                                                                                padding: '0',
                                                                                margin: '0 15px 0 0',
                                                                                position: 'relative'
                                                                            }
                                                                        })
                                                                    }
                                                                },
                                                                style: {
                                                                    display: 'flex',
                                                                    'flex-wrap': 'wrap',
                                                                }
                                                            },
                                                            {
                                                                p: dish.Eff
                                                            }
                                                        ]
                                                    })
                                                }
                                                clearInterval(quq)
                                            }
                                        }, 400)
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section',
                        },
                        {
                            div: function (j) {
                                $(j.container).render({
                                    div: {
                                        p: computer_.MiscText.Avatar_Costume[lang2]
                                    },
                                    class: 'a_section_head',
                                    style: {
                                        color: color0
                                    }
                                })
                                var quq = setInterval(function () {
                                    if (loaded_a_2.includes(this_avatar._name)) {
                                        if (_AvatarCostumeConfig[this_avatar._id].Costumes) {
                                            $(j.container).render({
                                                template: {
                                                    div: [
                                                        {
                                                            img: function (k) {
                                                                return imgpre + 'homdgcat-res/Avatar/' + k.data.Icon + '.png'
                                                            },
                                                            class: 'avatar_costume_img',
                                                            when: function (k) {
                                                                return k.data.Icon
                                                            },
                                                            event: {
                                                                error: function (d) {
                                                                    $(d.sender).hide()
                                                                }
                                                            }
                                                        },
                                                        {
                                                            div: [
                                                                {
                                                                    span: function (k) {
                                                                        return k.data.Name
                                                                    },
                                                                    style: {
                                                                        'font-weight': 'bold'
                                                                    }
                                                                },
                                                                {
                                                                    button: computer_.MiscText.Avatar_Costume_Story[lang2],
                                                                    when: function (k) {
                                                                        return k.data.ID
                                                                    },
                                                                    style: {
                                                                        height: '30px',
                                                                        width: '100px',
                                                                        'font-weight': 'bold',
                                                                        'margin': 'auto 10px'
                                                                    },
                                                                    class: 'asc_button',
                                                                    a: {
                                                                        'data-id': function (k) {
                                                                            return k.data.ID
                                                                        },
                                                                        'data-ic': function (k) {
                                                                            return k.data.Icon
                                                                        },
                                                                        'data-ib': function (k) {
                                                                            return k.data.Name
                                                                        }
                                                                    }
                                                                },
                                                            ],
                                                            style: {
                                                                margin: '5px 0px',
                                                            }
                                                        },
                                                        {
                                                            p: function (k) {
                                                                return k.data.Desc
                                                            }
                                                        }
                                                    ],
                                                    class: 'a_section_content'
                                                },
                                                data: _AvatarCostumeConfig[this_avatar._id] ? _AvatarCostumeConfig[this_avatar._id].Costumes : [],
                                            })
                                        }
                                        clearInterval(quq)
                                    }
                                }, 400)
                            },
                            class: 'a_section',
                        },
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_BasicInfo_Info[lang2]
                                    },
                                    class: 'a_section_head'
                                },
                                {
                                    div: [
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_1_1[lang2] + avatar_color + k.data.Constellation + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_1_2[lang2] + avatar_color + k.data.Birthday + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_1_3_0[lang2] + "<color style='color:" + color1 + "';><b>" + nation.Text[lang] + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_1_3[lang2] + avatar_color + k.data.Belong + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_2_1[lang2] + avatar_color + k.data._CV._CH + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_2_2[lang2] + avatar_color + k.data._CV._EN + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_2_3[lang2] + avatar_color + k.data._CV._JP + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_2_4[lang2] + avatar_color + k.data._CV._KR + "</b></color>"
                                            }
                                        },
                                    ],
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section_small'
                        },
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_BasicInfo_Battle[lang2]
                                    },
                                    class: 'a_section_head'
                                },
                                {
                                    div: [
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_Poise_1[lang2] + avatar_color + computer_.AvatarPoiseConfig[k.data.Poise].Name[lang] + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_Poise_2[lang2] + avatar_color + computer_.AvatarPoiseConfig[k.data.Poise].Poise.Endure + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_Poise_3[lang2] + avatar_color + (computer_.AvatarPoiseConfig[k.data.Poise].Poise.Wane1 / computer_.AvatarPoiseConfig[k.data.Poise].Poise.Wane2).toFixed(5).toString().replace('.00000', '').replace('000', '') + "</b></color>"
                                            }
                                        },
                                        {
                                            p: function (k) {
                                                return computer_.MiscText.Avatar_BasicInfo_Poise_4[lang2] + avatar_color + computer_.AvatarPoiseConfig[k.data.Poise].Poise.Recover + "</b></color>"
                                            }
                                        }
                                    ],
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section_small'
                        },
                    ]
                },
            }
        } else if (type == "Battle Skills" || type == "Passive Skills" || type == "Constellations") {
            dr = {
                "Battle Skills": [
                    {
                        div: {
                            div: [
                                {
                                    p: this_avatar.Name,
                                    style: {
                                        'text-align': 'center',
                                        margin: '0px auto 15px',
                                        width: '100%',
                                        color: color0,
                                        'font-weight': 'bold'
                                    }
                                },
                                {
                                    p: computer_.MiscText.Chart_Subtitle[lang],
                                    style: {
                                        margin: '-5px auto 15px',
                                        'font-size': '14px',
                                        'text-align': 'center',
                                        'color': '#f29e38',
                                        width: '100%',
                                        'font-weight': 'normal'
                                    }
                                },
                                {
                                    span: computer_.MiscText.StatVerChoose[lang]
                                },
                                {
                                    span: renderSVC(avatar),
                                    class: 'stat_ver_choose'
                                }
                            ],
                            class: 'a_section_head stat_ver_choose_wrap'
                        },
                        class: 'a_section'
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        div: [
                                            {
                                                img: function (k) {
                                                    return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon + '.png'
                                                },
                                                class: 'head_left',
                                                when: show_icon,
                                                event: {
                                                    error: function (d) {
                                                        $(d.sender).hide()
                                                    }
                                                }
                                            },
                                            {
                                                img: function (k) {
                                                    return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon2 + '.png'
                                                },
                                                class: 'head_left',
                                                when: "Icon2",
                                                event: {
                                                    error: function (d) {
                                                        $(d.sender).hide()
                                                    }
                                                }
                                            },
                                            {
                                                img: function (k) {
                                                    return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon3 + '.png'
                                                },
                                                class: 'head_left',
                                                when: "Icon3",
                                                event: {
                                                    error: function (d) {
                                                        $(d.sender).hide()
                                                    }
                                                }
                                            },
                                            {
                                                p: function (k) {
                                                    return k.data.Name
                                                },
                                                a: {
                                                    class: function (k) {
                                                        if (!show_icon) return ''
                                                        if (k.data.Icon3) return 'head_right hr_3'
                                                        if (k.data.Icon2) return 'head_right hr_2'
                                                        return 'head_right hr_1'
                                                    }
                                                }
                                            },
                                        ],
                                        class: 'a_section_head head_withimg'
                                    },
                                    {
                                        div: [
                                            {
                                                p: function (k) {
                                                    return k.data.Desc
                                                }
                                            }
                                        ],
                                        class: 'a_section_content'
                                    },
                                ],
                                class: 'battle_desc',
                            },
                            {
                                div: [
                                    {
                                        div: [
                                            {
                                                input: 'lv',
                                                a: {
                                                    type: 'number',
                                                    value: 10,
                                                    min: 1,
                                                    max: function (s) {
                                                        return s.data.ParamDesc[0].ParamLevelList.length
                                                    }
                                                },
                                                class: 'skill_lv_input'
                                            },
                                            {
                                                button: '▼',
                                                class: 'skill_lv_down'
                                            },
                                            {
                                                button: '▲',
                                                class: 'skill_lv_up'
                                            }
                                        ],
                                        class: 'a_section_head'
                                    },
                                    {
                                        div: "",
                                        style: {
                                            'height': '1px',
                                            'width': '100%'
                                        }
                                    },
                                    {
                                        div: [
                                            {
                                                div: [
                                                    {
                                                        span: function (s) {
                                                            return s.data.Desc
                                                        },
                                                        style: {
                                                            width: 'max-content'
                                                        }
                                                    },
                                                    /*{
                                                        span: function (s) {
                                                            var init_lv = s.data.ParamLevelList.length == 15 ? 9 : 0
                                                            return s.data.ParamLevelList[init_lv][lang]
                                                        },
                                                        style: {
                                                            'text-align': 'right',
                                                            'float': 'right'
                                                        },
                                                    },*/
                                                    {
                                                        span: function (s) {
                                                            var active_lv = 10
                                                            var total_lv = s.data.ParamLevelList.length
                                                            for (var i = 0; i < 15; i++) {
                                                                $(s.container).render({
                                                                    span: function (s) {
                                                                        var this_level_desc = s.data.ParamLevelList[i]
                                                                        return this_level_desc ? (this_level_desc ? this_level_desc : this_level_desc) : s.data.ParamLevelList[total_lv - 1]
                                                                    },
                                                                    class: 'lv lv' + (i + 1).toString()
                                                                });
                                                            }
                                                            $(s.container).children().hide()
                                                            $(s.container).children('.lv' + active_lv).show()
                                                        },
                                                        style: {
                                                            'text-align': 'right',
                                                            width: 'max-content',
                                                            'margin-left': '5px'
                                                        },
                                                    }
                                                ],
                                                datapath: 'ParamDesc',
                                                class: 'param'
                                            },
                                            {
                                                div: [
                                                    {
                                                        span: computer_.MiscText.Avatar_ExtraParamName_Charge[lang2],
                                                        style: {
                                                            'color': '#FFD780',
                                                        }
                                                    },
                                                    {
                                                        span: function (s) {
                                                            return s.data.Num
                                                        },
                                                        style: {
                                                            'text-align': 'right',
                                                            'color': '#FFD780',
                                                            'height': '30px',
                                                            'margin-left': '5px'
                                                        }
                                                    },
                                                ],
                                                class: 'param'
                                            },
                                            {
                                                div: [
                                                    {
                                                        span: computer_.MiscText.Avatar_ExtraParamName_Lock[lang2],
                                                        style: {
                                                            'color': '#FFD780',
                                                        }
                                                    },
                                                    {
                                                        span: function (s) {
                                                            return s.data.Lock.toFixed(1)
                                                        },
                                                        style: {
                                                            'text-align': 'right',
                                                            'color': '#FFD780',
                                                            'height': '30px',
                                                            'margin-left': '5px'
                                                        },
                                                        class: 'paramstat'
                                                    },
                                                ],
                                                class: 'param'
                                            }
                                        ],
                                        class: 'a_section_content'
                                    },
                                ],
                                class: 'battle_stat',
                            }
                        ],
                        data: skillconfig.BattleSkills,
                        style: {
                            margin: '0',
                            display: 'flex',
                            'flex-wrap': 'wrap',
                            'justify-content': 'space-evenly',
                            width: '100%'
                        }
                    },
                ],
                "Passive Skills": [
                    {
                        div: [
                            {
                                div: [
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon + '.png'
                                        },
                                        class: 'head_left',
                                        when: show_icon,
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon2 + '.png'
                                        },
                                        class: 'head_left',
                                        when: "Icon2",
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon3 + '.png'
                                        },
                                        class: 'head_left',
                                        when: "Icon3",
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        p: function (k) {
                                            return k.data.Name
                                        },
                                        a: {
                                            class: function (k) {
                                                if (!show_icon) return ''
                                                if (k.data.Icon3) return 'head_right hr_3'
                                                if (k.data.Icon2) return 'head_right hr_2'
                                                return 'head_right hr_1'
                                            }
                                        }
                                    },
                                ],
                                class: 'a_section_head head_withimg'
                            },
                            {
                                div: {
                                    p: function (k) {
                                        return k.data.Desc
                                    }
                                },
                                class: 'a_section_content'
                            },
                        ],
                        class: 'a_section',
                        data: skillconfig.PassiveSkills,
                    },
                ],
                "Constellations": [
                    {
                        div: [
                            {
                                div: [
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon + '.png'
                                        },
                                        class: 'head_left',
                                        when: show_icon,
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon2 + '.png'
                                        },
                                        class: 'head_left',
                                        when: "Icon2",
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        img: function (k) {
                                            return imgpre + 'homdgcat-res/AvatarSkill/' + k.data.Icon3 + '.png'
                                        },
                                        class: 'head_left',
                                        when: "Icon3",
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        p: function (k) {
                                            return k.data.Level + ' ' + k.data.Name
                                        },
                                        a: {
                                            class: function (k) {
                                                if (!show_icon) return ''
                                                if (k.data.Icon3) return 'head_right hr_3'
                                                if (k.data.Icon2) return 'head_right hr_2'
                                                return 'head_right hr_1'
                                            }
                                        }
                                    },
                                ],
                                class: 'a_section_head head_withimg'
                            },
                            {
                                div: [
                                    {
                                        p: function (k) {
                                            return k.data.Desc
                                        }
                                    },
                                ],
                                class: 'a_section_content'
                            },
                        ],
                        class: 'a_section',
                        data: skillconfig.Constellations,
                    },
                ],
            }
            dr["Battle Skills"] = dr["Battle Skills"].concat([hr_], dr["Passive Skills"], [hr_], dr["Constellations"])
            dr["Passive Skills"] = [dr["Battle Skills"][0]].concat(dr["Passive Skills"])
            dr["Constellations"] = [dr["Battle Skills"][0]].concat(dr["Constellations"])
        } else if (type == "Track Updates") {
            dr = {
                "Track Updates": [
                    {
                        div: {
                            div: [
                                {
                                    p: this_avatar.Name,
                                    style: {
                                        'text-align': 'center',
                                        margin: '0px auto 15px',
                                        width: '100%',
                                        color: color0,
                                        'font-weight': 'bold'
                                    }
                                },
                                {
                                    p: computer_.MiscText.Chart_Subtitle[lang],
                                    style: {
                                        margin: '-5px auto 15px',
                                        'font-size': '14px',
                                        'text-align': 'center',
                                        'color': '#f29e38',
                                        width: '100%',
                                        'font-weight': 'normal'
                                    }
                                },
                                {
                                    span: computer_.MiscText.StatVerChoose[lang]
                                },
                                {
                                    span: '',
                                    class: 'cl_choose'
                                }
                            ],
                            class: 'a_section_head stat_ver_choose_wrap'
                        },
                        class: 'a_section'
                    },
                ]
            }
        } else if (type == "Advanced Data") {
            dr = {
                "Advanced Data": {
                    data: otherdata,
                    template: [
                        temp_2,
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_Data_Ball[lang2]
                                    },
                                    style: {
                                        color: color0
                                    },
                                    class: 'a_section_head ml_b'
                                },
                                {
                                    div: {
                                        table: {
                                            tr: [
                                                {
                                                    td: `[[When]]`,
                                                    width: '60%'
                                                },
                                                {
                                                    td: function (k) {
                                                        drop = k.data.DropArray
                                                        if (!drop) {
                                                            return k.data.CD.toString() + "s"
                                                        }
                                                        out = ""
                                                        for (var i = 0; i < drop.length; i++) {
                                                            out += drop[i].Num.toString() + " (" + (drop[i].Chance * 100).toString() + "%)"
                                                            if (i + 1 < drop.length) { out += " / " }
                                                        }
                                                        return out.replace(' (100%)', '')
                                                    },
                                                    width: '40%',
                                                    style: {
                                                        'text-align': 'right',
                                                        'padding-left': '10px'
                                                    }
                                                }
                                            ],
                                            datapath: 'BallList',
                                            width: '100%',
                                            height: '30px',
                                            class: 'other_table'
                                        },
                                        width: '100%'
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section_small',
                            style: {
                                position: 'relative'
                            }
                        },
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_Data_Endure[lang2]
                                    },
                                    style: {
                                        color: color0
                                    },
                                    class: 'a_section_head ml_e'
                                },
                                {
                                    div: {
                                        table: {
                                            tr: [
                                                {
                                                    td: `[[Skill]]`,
                                                    width: '75%'
                                                },
                                                {
                                                    td: function (d) {
                                                        return d.data.Endure.toString()
                                                    },
                                                    width: '25%',
                                                    style: {
                                                        'text-align': 'right'
                                                    }
                                                },
                                            ],
                                            datapath: 'EndureList',
                                            style: {
                                                width: '100%',
                                                height: '30px',
                                                'padding-left': '10px'
                                            },
                                            class: 'other_table'
                                        },
                                        width: '100%'
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section_small',
                            style: {
                                position: 'relative'
                            }
                        },
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_Data_WindZone[lang2]
                                    },
                                    style: {
                                        color: color0
                                    },
                                    class: 'a_section_head ml_w'
                                },
                                {
                                    div: {
                                        table: [
                                            {
                                                thead: {
                                                    tr: function (d) {
                                                        $(d.container).render({
                                                            data: computer_.MiscText.Avatar_WindZone_Header,
                                                            template: {
                                                                th: `[[${lang2}]]`,
                                                                style: {
                                                                    'padding': "7px"
                                                                }
                                                            }
                                                        })
                                                    },
                                                    width: '100%'
                                                }
                                            },
                                            {
                                                tbody: function (d) {
                                                    $(d.container).render({
                                                        data: d.data,
                                                        template: {
                                                            tr: [
                                                                {
                                                                    td: `[[Skill]]`
                                                                },
                                                                {
                                                                    td: `[[Target]]`
                                                                },
                                                                {
                                                                    td: `[[Inner]] ~ [[Radius]]`
                                                                },
                                                                {
                                                                    td: `[[Strength]]`
                                                                },
                                                                {
                                                                    td: `[[Attenuation]]`
                                                                },
                                                                {
                                                                    td: function (p) {
                                                                        if (!p.data.Duration) {
                                                                            return ""
                                                                        }
                                                                        return p.data.Duration
                                                                    }
                                                                },
                                                                {
                                                                    td: function (p) {
                                                                        if (p.data.Reverse) {
                                                                            return "✔"
                                                                        }
                                                                        return ""
                                                                    }
                                                                },
                                                            ],
                                                            width: '100%',
                                                            class: 'windzone_table'
                                                        }
                                                    })
                                                },
                                                datapath: 'WindZoneList'
                                            }
                                        ],
                                        width: '100%'
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section',
                            style: {
                                position: 'relative',
                                display: 'none'
                            }
                        },
                        {
                            div: [
                                {
                                    table: [
                                        {
                                            thead: [
                                                {
                                                    tr: function (d) {
                                                        $(d.container).render({
                                                            data: computer_.MiscText.Avatar_Attack_Header,
                                                            template: {
                                                                th: `[[${lang2}]]`
                                                            }
                                                        })
                                                    }
                                                }
                                            ]
                                        },
                                        {
                                            tbody: function (d) {
                                                $(d.container).render({
                                                    data: damagedata.AttackList,
                                                    template: {
                                                        tr: [
                                                            {
                                                                td: `[[Skill]]`
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    return computer_.AvatarShapeConfig[p.data.Shape.Type].Name[lang]
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    var out = ""
                                                                    size = p.data.Shape.Size
                                                                    desc = computer_.AvatarShapeConfig[p.data.Shape.Type].Params
                                                                    for (var i = 0; i < size.length; i++) {
                                                                        out += desc[i][lang] + " " + size[i].toString()
                                                                        if (i + 1 < size.length) { out += "<br>" }
                                                                    }
                                                                    return out
                                                                }
                                                            },
                                                            {
                                                                td: `[[AtkTag]]`
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    elem = computer_.ElemNameConfig[p.data.Element]
                                                                    if (!elem) {
                                                                        return ""
                                                                    }
                                                                    return "<color style='color:" + computer_.TextColorConfig[elem.Color] + ";'><b>" + elem.Text[lang] + "</b></color>"
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: `[[GU]]`,
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: `[[AttTag]]`
                                                            },
                                                            {
                                                                td: `[[AttGrp]]`
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    var a = computer_.AvatarForceConfig[p.data.ForceType][lang]
                                                                    if (a == "None" || a == "无") { a = "" }
                                                                    return a
                                                                }
                                                            },
                                                            {
                                                                td: `[[RetreatType]]`
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    a = "(" + p.data.Force[0] + ", " + p.data.Force[1] + ")"
                                                                    if (a == "(0, 0)") { a = "" }
                                                                    return a
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.Blunt) {
                                                                        return "✔"
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: `[[Poise]]`,
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: `[[AttackType]]`,
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.Arkhe) {
                                                                        return p.data.Arkhe.toString()
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.HTime) {
                                                                        return p.data.HTime.toString()
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.HScale) {
                                                                        return p.data.HScale.toString()
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.BeHalt) {
                                                                        return "✔"
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: function (p) {
                                                                    if (p.data.CanInfuse) {
                                                                        return "✔"
                                                                    }
                                                                    return ""
                                                                },
                                                                class: 'attack_center'
                                                            },
                                                            {
                                                                td: `[[StrikeType]]`,
                                                                class: 'attack_center'
                                                            },
                                                        ]
                                                    }
                                                })
                                            }
                                        }
                                    ],
                                },
                            ],
                            class: 'attack_div',
                        }
                    ]
                },
            }
        } else if (type == "HomDGCat's Notes") {
            dr = {
                "HomDGCat's Notes": {
                    data: otherdata,
                    template: [
                        temp_2,
                        {
                            div: [
                                {
                                    div: {
                                        p: computer_.MiscText.Avatar_Data_Other[lang2]
                                    },
                                    style: {
                                        color: color0
                                    },
                                    class: 'a_section_head'
                                },
                                {
                                    div: {
                                        ul: {
                                            li: function (k) {
                                                return k.data
                                            },
                                            style: {
                                                'margin-top': '10px'
                                            },
                                            datapath: 'OtherDataList'
                                        },
                                        style: {
                                            'margin-top': '-10px'
                                        },
                                    },
                                    class: 'a_section_content'
                                },
                            ],
                            class: 'a_section'
                        }
                    ]
                },
            }
        } else if (type == "Stories") {
            dr = {
                "Stories": [
                    temp_2,
                    {
                        div: [
                            {
                                div: [
                                    {
                                        p: function (k) {
                                            return k.data.Title
                                        },
                                        style: {
                                            color: color0
                                        }
                                    }
                                ],
                                class: 'a_section_head'
                            },
                            {
                                div: [
                                    {
                                        p: function (k) {
                                            return k.data
                                        },
                                        datapath: 'Tips',
                                        style: {
                                            'font-size': '15px',
                                            'color': '#ffcc44',
                                        }
                                    },
                                    {
                                        p: function (k) {
                                            return k.data.Content
                                        }
                                    },
                                ],
                                class: 'a_section_content'
                            },
                        ],
                        class: 'a_section',
                        data: fetters.StoryList,
                    }
                ],
            }
        } else if (type == "Voicelines") {
            dr = {
                "Voicelines": [
                    temp_2,
                    {
                        div: [
                            {
                                div: {
                                    p: function (k) {
                                        return k.data.Title
                                    },
                                    style: {
                                        color: color0
                                    }
                                },
                                class: 'a_section_head'
                            },
                            {
                                div: [
                                    {
                                        p: function (k) {
                                            return k.data
                                        },
                                        datapath: 'Tips',
                                        style: {
                                            'font-size': '15px',
                                            'color': '#ffcc44',
                                        }
                                    },
                                    {
                                        p: function (k) {
                                            return k.data.Content
                                        }
                                    },
                                ],
                                class: 'a_section_content'
                            },
                        ],
                        class: 'a_section_small',
                        data: fetters.VoiceList,
                    }
                ],
            }
        } else {
            dr = {
                "Teapot Talks": {
                    template: [
                        temp_2,
                        hr_,
                        {
                            button: computer_.MiscText.TalkTip[lang2],
                            class: 'reset_talk_',
                            when: !talk_state
                        },
                        {
                            button: computer_.MiscText.ResetTalk[lang2],
                            class: 'reset_talk',
                            when: talk_state
                        }
                    ]
                }
            }
        }

        if ((type == "Teapot Talks") && (talk_need_init == 1)) {
            init_talk(_AvatarTeapotTalkList[this_avatar._id], this_avatar)
            talk_need_init = 0
        }

        return dr[type]

    }

    $('body').on('click', '.reset_talk', function () {
        talk_state = 0
        $(this).html(computer_.MiscText.TalkTip[lang2])
        $(this).removeClass('reset_talk').addClass('reset_talk_')
        $('.a_talk').empty()
        init_talk(_AvatarTeapotTalkList[cur_avatar._id], cur_avatar)
    })

    $('body').on('click', '.talk_2', function () {
        talk_state = 1
        $('.reset_talk_').html(computer_.MiscText.ResetTalk[lang2])
        $('.reset_talk_').removeClass('reset_talk_').addClass('reset_talk')
        $('.talk_2').fadeOut(500)
        $(this).removeClass('talk_2').fadeIn(1000, function () {
            if ($(this).hasClass('talk_21')) $(this).addClass('talk_1')
            if ($(this).hasClass('talk_20')) $(this).addClass('talk_0')
            if ($(this).attr('data-tnext')) {
                cur_tnext = JSON.parse($(this).attr('data-tnext'))
            } else {
                cur_tnext = []
            }
            write_talk(JSON.parse($(this).attr('data-next')), cur_avatar)
        })
    })

    function init_talk(talkids, this_avatar) {
        if (!_AvatarTeapotTalk[this_avatar._id]) return
        var cur_avatar_talks = _AvatarTeapotTalk[this_avatar._id].Talks
        talkids.forEach(function (talk_id) {
            var show_text = ''
            if (cur_avatar_talks[talk_id].Type) {
                show_text = "<color style='color:" + computer_.TextColorConfig[this_avatar.Element] + ";'>" + this_avatar.Name + ((lang == "CH") ? '：' : ': ') + '</color>'
            } else {
                show_text = ''
            }
            $('.a_talk').render({
                template: {
                    div: show_text + cur_avatar_talks[talk_id].Text,
                    class: 'talk talk_2 talk_' + cur_avatar_talks[talk_id].Type + ' talk_2' + cur_avatar_talks[talk_id].Type,
                    a: {
                        'data-next': JSON.stringify(cur_avatar_talks[talk_id].Next),
                        'data-tnext': JSON.stringify(cur_avatar_talks[talk_id].TNext),
                        'data-id': talk_id
                    }
                }
            })
        })
    }

    function write_talk(talkids, this_avatar) {
        if (!talk_state) return
        var cur_avatar_talks = _AvatarTeapotTalk[this_avatar._id].Talks
        var record_next = []
        var nothas_traveller = 1
        talkids.forEach(function (talk_id) {
            if (!cur_tnext.length) {
                cur_tnext = cur_avatar_talks[talk_id].TNext ? cur_avatar_talks[talk_id].TNext : []
            }
            var show_text = ''
            if (cur_avatar_talks[talk_id].Type) {
                show_text = "<color style='color:" + computer_.TextColorConfig[this_avatar.Element] + ";'>" + this_avatar.Name + ((lang == "CH") ? '：' : ': ') + '</color>'
            } else {
                show_text = ''
            }
            nothas_traveller *= cur_avatar_talks[talk_id].Type
            $('.a_talk').render({
                template: {
                    div: show_text + cur_avatar_talks[talk_id].Text,
                    class: 'talk act talk_' + cur_avatar_talks[talk_id].Type,
                    a: {
                        'data-next': JSON.stringify(cur_avatar_talks[talk_id].Next),
                        'data-tnext': JSON.stringify(cur_avatar_talks[talk_id].TNext),
                        'data-id': talk_id
                    },
                    style: {
                        display: 'none'
                    }
                }
            })
            if (cur_avatar_talks[talk_id].Type) record_next = record_next.concat(cur_avatar_talks[talk_id].Next)
        })
        if (nothas_traveller) {
            $('.act').fadeIn(1000, function () {
                $('.act').removeClass('act')
                if (record_next.length) {
                    write_talk(record_next, this_avatar)
                } else if (cur_tnext.length) {
                    var temp = cur_tnext
                    cur_tnext = []
                    write_talk(temp, this_avatar)
                } else {
                    $('.a_talk').render({
                        template: {
                            hr: '',
                            style: {
                                'width': '100%',
                                'height': '1px',
                                'background-color': '#27363E',
                                'margin-top': '15px',
                                'margin-bottom': '15px'
                            }
                        },
                    })
                }
            })
        } else {
            $('.act').fadeIn(1000, function () {
                $('.act').removeClass('act')
            })
        }
    }

    $('body').on('click', '.talk_0', function () {
        $(this).siblings('.talk_0').css('opacity', '0.5')
        $('.talk_0').removeClass('talk_0').addClass('talk_0_')
        $(this).fadeIn(1000, function () {
            var record_next = JSON.parse($(this).attr('data-next'))
            if (record_next.length) {
                write_talk(record_next, cur_avatar)
            } else if (cur_tnext.length) {
                var temp = cur_tnext
                cur_tnext = []
                write_talk(temp, cur_avatar)
            } else {
                $('.a_talk').render({
                    template: {
                        hr: '',
                        style: {
                            'width': '100%',
                            'height': '1px',
                            'background-color': '#27363E',
                            'margin-top': '15px',
                            'margin-bottom': '15px'
                        }
                    },
                })
            }
        })
    })

    function renderSVC(i) {
        var skillvers = Object.keys(_AvatarSkillPConfig[i].Ver)
        V = {
            "1": 'v1',
            "2": 'v2',
            "3": 'v3',
            "4": 'v4',
            "5": 'v5',
            "6": 'v6',
            "L": computer_.MiscText.Live_Name[lang3]
        }
        var options = {}
        skillvers.forEach(function (k) {
            options[V[k]] = k
        })
        return {
            select: '',
            options: options
        }
    }

    function renderSVW(wpn) {
        var i = wpn.EquipAffixID ? wpn.EquipAffixID : 111301
        return SVW(i)
    }

    function SVW(i) {
        var skillvers = Object.keys(_WeaponAffixPConfig[i].Ver)
        V = {
            "1": 'v1',
            "2": 'v2',
            "3": 'v3',
            "4": 'v4',
            "5": 'v5',
            "6": 'v6',
            "L": computer_.MiscText.Live_Name[lang3]
        }
        var options = {}
        skillvers.forEach(function (k) {
            options[V[k]] = k
        })
        return {
            select: '',
            options: options
        }
    }

    function renderHN() {
        $('.hn_data').empty()
        _NA.forEach(function (u) {
            if (!loaded_a_1.includes(u)) {
                let script_computer_2 = document.createElement('script')
                script_computer_2.src = `/gi/${lang3}/Avatar/${u}_1.js`
                document.head.append(script_computer_2)
                script_computer_2.onload = function () {
                    _AvatarDataConfig = {..._AvatarDataConfig, ..._AvatarDataConfig_}
                    _AvatarSkillPConfig = {..._AvatarSkillPConfig, ..._AvatarSkillPConfig_}
                    _AvatarAttackConfig = {..._AvatarAttackConfig, ..._AvatarAttackConfig_}
                    loaded_a_1.push(u)
                    hn_write_avatar(u)
                }
            } else {
                hn_write_avatar(u)
            }
        })
        /*_NW.forEach(function (u) {
            if (!loaded_w.includes(u)) {
                let script_computer_2 = document.createElement('script')
                script_computer_2.src = `/gi/${lang3}/Weapon/${u}.js`
                document.head.append(script_computer_2)
                script_computer_2.onload = function () {
                    _WeaponAffixPConfig = {..._WeaponAffixPConfig, ..._WeaponAffixPConfig_}
                    weapon_story_cache = {...weapon_story_cache, ...weapon_story_cache_}
                    loaded_w.push(u)
                    hn_write_weapon(u)
                }
            } else {
                hn_write_weapon(u)
            }
        })*/
    }

    function renderCL(v) {
        $('.cl_data').empty()
        _NA.forEach(function (u) {
            if (!loaded_a_1.includes(u)) {
                let script_computer_2 = document.createElement('script')
                script_computer_2.src = `/gi/${lang3}/Avatar/${u}_1.js`
                document.head.append(script_computer_2)
                script_computer_2.onload = function () {
                    _AvatarDataConfig = {..._AvatarDataConfig, ..._AvatarDataConfig_}
                    _AvatarSkillPConfig = {..._AvatarSkillPConfig, ..._AvatarSkillPConfig_}
                    _AvatarAttackConfig = {..._AvatarAttackConfig, ..._AvatarAttackConfig_}
                    loaded_a_1.push(u)
                    cl_write_avatar(u, v.substring(1, 2), v.substring(0, 1))
                }
            } else {
                cl_write_avatar(u, v.substring(1, 2), v.substring(0, 1))
            }
        })
        _NW.forEach(function (u) {
            if (!loaded_w.includes(u)) {
                let script_computer_2 = document.createElement('script')
                script_computer_2.src = `/gi/${lang3}/Weapon/${u}.js`
                document.head.append(script_computer_2)
                script_computer_2.onload = function () {
                    _WeaponAffixPConfig = {..._WeaponAffixPConfig, ..._WeaponAffixPConfig_}
                    weapon_story_cache = {...weapon_story_cache, ...weapon_story_cache_}
                    loaded_w.push(u)
                    cl_write_weapon(u, v.substring(1, 2), v.substring(0, 1))
                }
            } else {
                cl_write_weapon(u, v.substring(1, 2), v.substring(0, 1))
            }
        })
    }

    function cl_write_avatar(u, v1, v2) {
        console.log(u + v1 + v2)
        var results = changes_avatar(u, v1, v2)
        results.forEach(function (w) {
            $('.cl_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `homdgcat-res/Avatar/UI_AvatarIcon_${u}.png`,
                                class: 'head_left',
                                event: {
                                    error: function (d) {
                                        $(d.sender).hide()
                                    }
                                }
                            },
                            {
                                p: w.N,
                                class: 'head_right hr_1'
                            }
                        ],
                        class: 'a_section_head head_withimg'
                    },
                    {
                        div: w.V,
                        class: 'a_section_content',
                        style: {
                            display: 'none'
                        }
                    }
                ],
                class: 'a_section delete'
            })
        })
        var v2_ver = "v" + v2
        if (v2 == "L") {
            var v2_ver = "Live"
        }
        if (_changelog[u]) {
            if (_changelog[u][v2_ver] && _changelog[u][v2_ver].length) {
                $('.cl_data').render({
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + `homdgcat-res/Avatar/UI_AvatarIcon_${u}.png`,
                                    class: 'head_left',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    p: computer_.MiscText.ChangeLog_Other[lang2] + ' +',
                                    class: 'head_right hr_1'
                                }
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: {
                                p: function (h) {
                                    return h.data.replaceAll("#", "</color>").replaceAll("@", "<color style='color:#f29e38;'>")
                                },
                                data: _changelog[u][v2_ver],
                                style: {
                                    'margin': '10px 0'
                                }
                            },
                            class: 'a_section_content',
                            style: {
                                display: 'none'
                            }
                        }
                    ],
                    class: 'a_section delete'
                })
            }
        }
    }

    function cl_write_weapon(v, v1, v2) {
        o_this = 0
        for (const i in _WeaponConfig) {
            if (_WeaponConfig[i]._id == v) {
                o_this = _WeaponConfig[i]
                break
            }
        }
        _old = _WeaponAffixPConfig[o_this.EquipAffixID].Ver[v1].Affix.join("<br>").replaceAll("<color style='color:#99FFFFFF'>", "@").replaceAll("</color>", "$").replaceAll("<br> ", "")
        _new = _WeaponAffixPConfig[o_this.EquipAffixID].Ver[v2].Affix.join("<br>").replaceAll("<color style='color:#99FFFFFF'>", "@").replaceAll("</color>", "$").replaceAll("<br> ", "")
        desc_diff = dif(_old, _new)
        desc_change = ""
        desc_diff.forEach(function (u) {
            if (u.added) {
                desc_change += "<span style='background-color:#006600'>" + u.value + "</span>"
            } else if (u.removed) {
                if (desc_diff.length < 36) desc_change += "<span style='background-color:#880000'><del>" + u.value + "</del></span>"
            } else {
                desc_change += u.value
            }
        })
        if (_old == _new) desc_change = ""
        desc_change.replaceAll("colorstyle", "color style")
        var show_others = 0
        var v2_ver = "v" + v2
        if (v2 == "L") {
            var v2_ver = "Live"
        }
        if (_changelog[o_this._id]) {
            var cl_this = _changelog[o_this._id]
            if (cl_this[v2_ver] && cl_this[v2_ver].length) {
                show_others = 1
            }
        }
        if (desc_change.length || show_others) {
            $('.cl_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `homdgcat-res/Weapon/${o_this.Icons[1]}.png`,
                                class: 'head_left',
                                event: {
                                    error: function (d) {
                                        $(d.sender).hide()
                                    }
                                }
                            },
                            {
                                p: o_this.Name + " +",
                                class: 'head_right hr_1'
                            }
                        ],
                        class: 'a_section_head head_withimg'
                    },
                    {
                        div: function (h) {
                            var ret_0 = []
                            if (show_others) {
                                cl_this[v2_ver].forEach(function (g) {
                                    ret_0.push({
                                        p: g.replaceAll("#", "</color>").replaceAll("@", "<color style='color:#f29e38;'>"),
                                        style: {
                                            'margin': '10px 0'
                                        }
                                    })
                                })
                            }
                            ret_0.push({
                                p: "<b><color style='color:#f29e38;'>" + o_this.EquipAffixName + "</color></b><br>" + desc_change.replaceAll("@", "<color style='color:#99FFFFFF'>").replaceAll("$", "</color>"),
                                when: desc_change.length > 0
                            })
                            $(h.container).render(ret_0)
                        },
                        class: 'a_section_content',
                        style: {
                            display: 'none'
                        }
                    }
                ],
                class: 'a_section delete'
            })
        }
    }

    function hn_write_avatar(u) {
        o_this = 0
        for (const i in __AvatarInfoConfig) {
            if (__AvatarInfoConfig[i]._name == u) {
                o_this = __AvatarInfoConfig[i]
                break
            }
        }
        $('.hn_data').render({
            div: [
                {
                    div: [
                        {
                            img: imgpre + `homdgcat-res/Avatar/UI_AvatarIcon_${u}.png`,
                            class: 'head_left',
                            event: {
                                error: function (d) {
                                    $(d.sender).hide()
                                }
                            }
                        },
                        {
                            p: `<color style='color:${colors[o_this.Element]}'>` + o_this.Name + '</color><span style="font-size:0.87em">+' + _AvatarDataConfig[u].OtherDataList.length + '</span>',
                            class: 'head_right hr_1'
                        }
                    ],
                    class: 'a_section_head head_withimg'
                },
                {
                    div: function (h) {
                        var ret_1 = []
                        _AvatarDataConfig[u].OtherDataList.forEach(function (g) {
                            ret_1.push({
                                p: g,
                                style: {
                                    margin: '10px 0'
                                }
                            })
                        })
                        $(h.container).render(ret_1)
                    },
                    class: 'a_section_content',
                    style: {
                        display: 'none'
                    }
                }
            ],
            class: 'a_section delete'
        })

    }
 
    $('body').on('change', '.changelog select', function () {
        renderCL($('.changelog select').val())
    })

    function popRelic() {
        $('.common-area-2').render({
            template: [{
                div: {
                    div: [
                        {
                            img: function (k) {
                                return imgpre + 'homdgcat-res/Relic/' + k.data.Icon + '_4.png'
                            },
                            class: 'relic-left',
                            event: {
                                error: function (d) {
                                    $(d.sender).hide()
                                }
                            }
                        },
                        {
                            div: {
                                p: function (k) {
                                    return k.data.Name
                                }
                            },
                            class: 'relic-right'
                        }
                    ],
                    class: 'relic-card hover-shadow',
                    data: _RelicConfig,
                    click: function (p) {
                        doRelic(p.org_data)
                    }
                },
                class: 'relic-area'
            }]
        });
    }

    function doRelic(cr) {
        cur_relic = cr
        let script_computer_2 = document.createElement('script')
        script_computer_2.src = `/gi/${lang3}/Relic/${cur_relic.ID}.js`
        document.head.append(script_computer_2)
        script_computer_2.onload = function () {
            relic_story_cache = {...relic_story_cache, ...relic_story_cache_}
            loaded_r.push(cur_relic.ID)
        }
        $('.content').hide()
        $('.content_2').empty().render({
            data: cr,
            template: [
                {
                    section: {
                        p: computer_.MiscText.Back[lang]
                    },
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_1',
                    },
                },
                {
                    section: [
                        {
                            p: computer_.MiscText.Back[lang]
                        },
                        {
                            closeicon: '✕'
                        }
                    ],
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_2',
                    },
                },
                {
                    section: '',
                    class: 'r_data',
                    style: {
                        'justify-content': 'space-evenly',
                        'display': 'flex',
                        'flex-wrap': 'wrap'
                    }
                }
            ]
        });
        $('.content_2').show()
        window.location.hash = '_' + cr.ID
        $('h3 .tlsub').html(computer_.MiscText.Translate_.replaceAll("'>", `${window.location.hash}'>`));
        renderRelicPage()
        $('.scroller').scrollTop($('h3').height())
    }

    function renderRelicPage() {
        $('.r_data').empty().render({
            template: [
                {
                    div: [
                        {
                            div: {
                                p: cur_relic.Name
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'margin-top': '25px'
                            }
                        },
                        {
                            div: [
                                {
                                    img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + '_4.png',
                                    class: 'relic_image',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + '_2.png',
                                    class: 'relic_image',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + '_5.png',
                                    class: 'relic_image',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + '_1.png',
                                    class: 'relic_image',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + '_3.png',
                                    class: 'relic_image',
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                            ],
                            class: 'a_section_content',
                            style: {
                                display: 'flex',
                                'flex-wrap': 'wrap',
                                'justify-content': 'center'
                            }
                        },
                    ],
                    class: 'a_section'
                },
                {
                    div: [
                        {
                            div: {
                                p: function (k) {
                                    var num = k.data.Num ? k.data.Num : ''
                                    var skl = k.data.Skill ? k.data.Skill : ''
                                    return "<color style='color:#df903b'><b>" + num + "</b></color> " + skl
                                },
                                style: {
                                    'margin': '15px 0'
                                },
                                data: cur_relic.Skills
                            },
                            class: 'a_section_content',
                            style: {
                                'margin': '8px 15px -8px'
                            },
                        },
                    ],
                    class: 'a_section',
                },
                {
                    div: [
                        {
                            div: {
                                p: computer_.MiscText.Avatar_Weapon_Extra[lang2]
                            },
                            class: 'a_section_head'
                        },
                        {
                            div: {
                                ul: {
                                    li: function (k) {
                                        return k.data
                                    },
                                    style: {
                                        'margin-top': '10px'
                                    },
                                    data: cur_relic.Extra
                                },
                                style: {
                                    'margin-top': '-10px'
                                },
                            },
                            class: 'a_section_content'
                        },
                    ],
                    class: 'a_section',
                    when: cur_relic.Extra && cur_relic.Extra.length
                },
            ]
        })
        if (!loaded_r.includes(cur_relic.ID)) {
            ki = setInterval(function () {
                if (loaded_r.includes(cur_relic.ID)) {
                    clearInterval(ki)
                    renderRelicStory()
                }
            }, 200)
        } else {
            renderRelicStory()
        }
    }

    function renderRelicStory() {
        if (!relic_story_cache[cur_relic.ID]) return
        relic_story_cache[cur_relic.ID].forEach(function (t, i) {
            var l = ["_0", "_4", "_2", "_5", "_1", "_3"][i + 1]
            $('.r_data').render([
                {
                    div: [
                        {
                            div: {
                                p: cur_relic.Parts[i]
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'margin-top': '25px'
                            }
                        },
                        {
                            div: [
                                {
                                    div: {
                                        img: imgpre + 'homdgcat-res/Relic/' + cur_relic.Icon + l + '.png',
                                        class: 'relic_image',
                                        event: {
                                            click: function () {
                                                $('.r_select span').removeClass('active')
                                                $('.r_select span[data-id="1"]').addClass('active')
                                            },
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        },
                                    },
                                    style: {
                                        'margin': '0',
                                        'width': '100%',
                                        display: 'flex',
                                        'flex-wrap': 'wrap',
                                        'justify-content': 'center'
                                    }
                                },
                                {
                                    p: t.Desc,
                                    style: {
                                        'text-align': 'center'
                                    }
                                },
                                {
                                    p: t.Story[0],
                                    style: {
                                        'font-size': '0.9em'
                                    }
                                }
                            ],
                            class: 'a_section_content'
                        },
                    ],
                    class: 'a_section'
                },
            ])
        })
    }

    function popWeapon(o) {
        $('.common-area-2').render({
            template: [{
                section: [
                    {
                        schedule: '5★',
                        a: {
                            'data-id': 5
                        },
                        class: 'active'
                    },
                    {
                        schedule: '4★',
                        a: {
                            'data-id': 4
                        }
                    },
                    {
                        schedule: '3★',
                        a: {
                            'data-id': 3
                        }
                    }
                ],
                class: 'weapon-rarity'
            }, {
                section: weaponResult(o, 5),
                class: 'weapon-result'
            }]
        });
    }

    function weaponResult(o, w) {
        return {
            div: function (d) {
                _WeaponConfig.forEach(function (wpn) {
                    if (wpn.Type == o + 1 && wpn.Rank == w) {
                        $(d.container).render({
                            div: [
                                {
                                    img: function (k) {
                                        rlname = k.data.Icons[0]
                                        return imgpre + `homdgcat-res/Weapon/${rlname}.png`
                                    },
                                    style: {
                                        width: '50%',
                                        'min-width': '80px'
                                    },
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    img: function (k) {
                                        rlname = k.data.Icons[1]
                                        return imgpre + `homdgcat-res/Weapon/${rlname}.png`
                                    },
                                    style: {
                                        width: '50%',
                                        'min-width': '80px'
                                    },
                                    event: {
                                        error: function (d) {
                                            $(d.sender).hide()
                                        }
                                    }
                                },
                                {
                                    p: `[[Name]]`,
                                    style: {
                                        'font-weight': 'bold'
                                    },
                                    class: 'avatar-name2'
                                },
                                {
                                    p: [
                                        {
                                            img: imgpre + 'homdgcat-res/AvatarSkill/_ATK.png',
                                            class: 'weapon-atk'
                                        },
                                        function (k) {
                                            return k.data.Stat.toFixed(0)
                                        }
                                    ],
                                    class: 'avatar-title2'
                                },
                                {
                                    p: function (p) {
                                        promote_value = p.data.CustomStat
                                        if (!p.data.Custom) {
                                            return "-"
                                        }
                                        promote_config = computer_.AvatarCustomPromoteConfig[p.data.Custom]
                                        if (promote_config.ShowType === "p") {
                                            promote_value = (promote_value * 100).toFixed(1).toString() + "%"
                                        } else {
                                            promote_value = promote_value.toFixed(1).toString()
                                        }
                                        return "+" + promote_value + " " + promote_config.Text[lang]
                                    },
                                    class: 'avatar-title2'
                                },
                            ],
                            data: wpn,
                            class: 'avatar-card2 hover-shadow',
                            click: function () {
                                if (click_cd) return
                                click_cd = 1
                                setTimeout(function () { click_cd = 0 }, 1500)
                                renderWeaponInfo(wpn)
                            }
                        })
                    }
                })
            },
            class: 'avatar-area'
        }
    }

    function renderWeaponInfo(wpn) {
        cur_weapon_id = wpn._id
        renderWeaponInfoAfter(wpn)
        if (!loaded_w.includes(wpn._id)) {
            let script_computer_2 = document.createElement('script')
            script_computer_2.src = `/gi/${lang3}/Weapon/${wpn._id}.js`
            document.head.append(script_computer_2)
            script_computer_2.onload = function () {
                _WeaponAffixPConfig = {..._WeaponAffixPConfig, ..._WeaponAffixPConfig_}
                weapon_story_cache = {...weapon_story_cache, ...weapon_story_cache_}
                loaded_w.push(wpn._id)
            }
        }
    }

    function renderWeaponInfoAfter(wpn) {
        toggle_story = 0
        weapon_stat_ver = wpn.V
        cur_story_ver = 0
        cur_weapon_affix_id = wpn.EquipAffixID
        cur_wpn = wpn
        $('.content').hide()
        $('.content_2').empty().render({
            template: [
                {
                    section: {
                        p: computer_.MiscText.Back[lang]
                    },
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_1',
                    },
                },
                {
                    section: [
                        {
                            p: computer_.MiscText.Back[lang]
                        },
                        {
                            closeicon: '✕'
                        }
                    ],
                    event: {
                        click: returnNormal
                    },
                    class: 'mon_head',
                    a: {
                        id: 'back_2',
                    },
                },
                {
                    section: skillTemplate(wpn),
                    style: {
                        'justify-content': 'space-evenly',
                        'display': 'flex',
                        'flex-wrap': 'wrap'
                    },
                    class: 'weapon_section'
                }
            ]
        });
        $('.content_2').show()
        $('.scroller').scrollTop($('h3').height())
        window.location.hash = '_' + wpn._id
        $('h3 .tlsub').html(computer_.MiscText.Translate_.replaceAll("'>", `${window.location.hash}'>`));
        if (loaded_w.includes(wpn._id)) {
            skillTemplateAfter(wpn)
            $('.stat_ver_choose_w select').val(weapon_stat_ver)
            load_weapon_story_()
        } else {
            clearInterval(owl)
            owl = setInterval(function () {
                if (loaded_w.includes(wpn._id)) {
                    skillTemplateAfter(wpn)
                    $('.stat_ver_choose_w select').val(weapon_stat_ver)
                    load_weapon_story_()
                    clearInterval(owl)
                }
            }, 200)
        }
    }

    function skillTemplate(wpn) {
        show_num_0 = ''
        show_num_1 = ''
        show_num_2 = ''
        if (wpn.Rank == 3) {
            show_num_0 = 'x2 / x6 / x6 / x3'
            show_num_1 = 'x10 / x12 / x18'
            show_num_2 = 'x6 / x10 / x12'
        } else if (wpn.Rank == 4) {
            show_num_0 = 'x3 / x9 / x9 / x4'
            show_num_1 = 'x15 / x18 / x27            '
            show_num_2 = 'x10 / x15 / x18'
        } else {
            show_num_0 = 'x5 / x14 / x14 / x6'
            show_num_1 = 'x23 / x27 / x41'
            show_num_2 = 'x15 / x23 / x27'
        }
        var upper = [
            {
                div: [
                    {
                        div: {
                            p: wpn.Name
                        },
                        class: 'a_section_head',
                        style: {
                            'text-align': 'center',
                            'margin-top': '25px'
                        }
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        img: imgpre + 'homdgcat-res/Weapon/' + wpn.Icons[0] + '.png',
                                        style: {
                                            width: '40%',
                                            'max-width': '140px'
                                        },
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                    {
                                        img: imgpre + 'homdgcat-res/Weapon/' + wpn.Icons[1] + '.png',
                                        style: {
                                            width: '40%',
                                            'max-width': '140px'
                                        },
                                        event: {
                                            error: function (d) {
                                                $(d.sender).hide()
                                            }
                                        }
                                    },
                                ],
                                style: {
                                    'margin': 0,
                                    display: 'flex',
                                    'flex-wrap': 'wrap',
                                    'justify-content': 'center',
                                }
                            },
                            {
                                p: wpn.Desc,
                                style: {
                                    'text-align': 'center'
                                }
                            },
                            {
                                p: function (k) {
                                    var st = wpn.Stat.toFixed(0)
                                    var ret0 = "<b>" + st + "</b>"
                                    promote_value = wpn.CustomStat
                                    var ret1 = ""
                                    if (!wpn.Custom) {
                                        ret1 = "-"
                                    } else {
                                        promote_config = computer_.AvatarCustomPromoteConfig[wpn.Custom]
                                        if (promote_config.ShowType === "p") {
                                            promote_value = (promote_value * 100).toFixed(1).toString() + "%"
                                        } else {
                                            promote_value = promote_value.toFixed(1).toString()
                                        }
                                        ret1 = "<b>+" + promote_value + " " + promote_config.Text[lang3] + "</b>"
                                    }
                                    return ret0 + " / " + ret1
                                },
                                style: {
                                    'font-size': '1.2em',
                                    'text-align': 'center',
                                    'margin-top': '10px',
                                }
                            },
                        ],
                        class: 'a_section_content'
                    },
                ],
                class: 'a_section',
            },
            {
                div: '',
                class: 'a_section weapon_skill',
            },
            {
                div: [
                    {
                        div: {
                            p: computer_.MiscText.Avatar_Weapon_Extra[lang2]
                        },
                        class: 'a_section_head'
                    },
                    {
                        div: {
                            ul: {
                                li: function (k) {
                                    return k.data
                                },
                                style: {
                                    'margin-top': '10px'
                                },
                                data: wpn.Extra
                            },
                            style: {
                                'margin-top': '-10px'
                            },
                        },
                        class: 'a_section_content'
                    },
                ],
                class: 'a_section',
                when: wpn.Extra.length
            },
            {
                div: [
                    {
                        div: computer_.AvatarNationConfig[weapon_asc[wpn.AscMatID][0]].Text[lang] + " / " + computer_.WeaponTalentConfig[weapon_asc[wpn.AscMatID][1]][lang],
                        style: {
                            'padding-top': '15px',
                            'text-align': 'center'
                        },
                        class: 'a_section_head'
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        a: '/gi/item/' + wpn.AscMatID + '?lang=' + lang3,
                                        t: {
                                            img: imgpre + 'homdgcat-res/Mat/UI_ItemIcon_' + wpn.AscMatID + '.png',
                                            style: {
                                                width: '60px'
                                            },
                                            event: {
                                                error: function (d) {
                                                    $(d.sender).hide()
                                                }
                                            }
                                        },
                                        attr: { target: '_blank' },
                                        class: 'mat_a',
                                        style: {
                                            padding: '0px 10px'
                                        }
                                    },
                                    {
                                        p: function (k) {
                                            var mat = _MaterialConfig[wpn.AscMatID]
                                            if (!mat) return ""
                                            if (!mat.Text) return ""
                                            return mat.Text + '<br>' + show_num_0
                                        }
                                    }
                                ],
                                class: 'avatar_mat'
                            },
                            {
                                div: [
                                    {
                                        a: function (k) {
                                            if (!wpn.MonIDs) return ''
                                            if (wpn.MonIDs.length <= 0) return ''
                                            return '/gi/monster/' + wpn.MonIDs[0] + '?level=93'
                                        },
                                        t: [
                                            {
                                                img: function (k) {
                                                    if (!wpn.MonIcons) return imgpre + "homdgcat-res/monster/keq.png"
                                                    if (wpn.MonIcons.length <= 0) return imgpre + "homdgcat-res/monster/keq.png"
                                                    return imgpre + "homdgcat-res/monster/" + wpn.MonIcons[0] + ".png"
                                                },
                                                style: {
                                                    width: '60px'
                                                },
                                                event: {
                                                    error: function (d) {
                                                        $(d.sender).hide()
                                                    }
                                                }
                                            },
                                        ],
                                        attr: { target: '_blank' },
                                        class: 'mat_a',
                                        style: {
                                            padding: '0px 10px'
                                        }
                                    },
                                    {
                                        a: function (k) {
                                            return '/gi/item/' + wpn.MatIDs[0] + '?lang=' + lang3
                                        },
                                        t: {
                                            img: function (k) {
                                                var mat = _MaterialConfig[wpn.MatIDs[0]]
                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                            },
                                            class: 'img_2',
                                            style: {
                                                width: '60px'
                                            },
                                            event: {
                                                error: function (d) {
                                                    $(d.sender).hide()
                                                }
                                            }
                                        },
                                        attr: { target: '_blank' },
                                        class: 'mat_a'
                                    },
                                    {
                                        p: function (k) {
                                            var mat = _MaterialConfig[wpn.MatIDs[0]]
                                            if (!mat) return ""
                                            if (!mat.Text) return ""
                                            return mat.Text + '<br>' + show_num_1
                                        }
                                    }
                                ],
                                class: 'avatar_mat'
                            },
                            {
                                div: [
                                    {
                                        a: function (k) {
                                            if (!wpn.MonIDs) return ''
                                            if (wpn.MonIDs.length <= 0) return ''
                                            return '/gi/monster/' + wpn.MonIDs[1] + '?level=93'
                                        },
                                        t: [
                                            {
                                                img: function (k) {
                                                    if (!wpn.MonIcons) return imgpre + "homdgcat-res/monster/keq.png"
                                                    if (wpn.MonIcons.length <= 0) return imgpre + "homdgcat-res/monster/keq.png"
                                                    return imgpre + "homdgcat-res/monster/" + wpn.MonIcons[1] + ".png"
                                                },
                                                style: {
                                                    width: '60px'
                                                },
                                                event: {
                                                    error: function (d) {
                                                        $(d.sender).hide()
                                                    }
                                                }
                                            },
                                        ],
                                        attr: { target: '_blank' },
                                        class: 'mat_a',
                                        style: {
                                            padding: '0px 10px'
                                        }
                                    },
                                    {
                                        a: function (k) {
                                            return '/gi/item/' + wpn.MatIDs[1] + '?lang=' + lang3
                                        },
                                        t: {
                                            img: function (k) {
                                                var mat = _MaterialConfig[wpn.MatIDs[1]]
                                                if (!mat) return imgpre + "homdgcat-res/monster/keq.png"
                                                if (!mat.Icon) return imgpre + "homdgcat-res/monster/keq.png"
                                                return imgpre + "homdgcat-res/Mat/" + mat.Icon + ".png"
                                            },
                                            class: 'img_2',
                                            style: {
                                                width: '60px'
                                            },
                                            event: {
                                                error: function (d) {
                                                    $(d.sender).hide()
                                                }
                                            }
                                        },
                                        attr: { target: '_blank' },
                                        class: 'mat_a'
                                    },
                                    {
                                        p: function (k) {
                                            var mat = _MaterialConfig[wpn.MatIDs[1]]
                                            if (!mat) return ""
                                            if (!mat.Text) return ""
                                            return mat.Text + '<br>' + show_num_2
                                        }
                                    }
                                ],
                                class: 'avatar_mat'
                            },
                        ],
                        style: {
                            display: 'flex',
                            'flex-wrap': 'wrap',
                            'justify-content': 'space-evenly',
                        },
                        class: 'a_section_content'
                    }
                ],
                class: 'a_section'
            },
            {
                div: '',
                class: 'a_section story',
            },
        ]
        return upper
    }

    function skillTemplateAfter(wpn) {
        $('.story').empty().render([
            {
                div: {
                    p: computer_.MiscText.Avatar_Weapon_Story[lang2]
                },
                class: 'a_section_head'
            },
            {
                div: '',
                class: 'a_section_content story_this'
            },
        ])
        var info = _WeaponAffixPConfig[wpn.EquipAffixID].Ver[weapon_stat_ver].Affix
        $('.weapon_skill').empty().render([
            {
                div: [
                    {
                        span: wpn.EquipAffixName,
                        style: {
                            'margin-left': '0px',
                            'margin-right': '15px',
                        }
                    },
                    {
                        span: renderSVW(wpn),
                        class: 'stat_ver_choose_w',
                        style: {
                            'margin-left': '0px',
                            'margin-right': '0',
                            'margin-top': '3px'
                        }
                    }
                ],
                class: 'a_section_head'
            },
            {
                div: {
                    p: '[[.]]',
                    data: info
                },
                class: 'a_section_content'
            },
        ])
    }

    $('body').on('click', '.sort schedule', function () {
        if ($(this).hasClass('active')) {
            return
        }
        $(this).addClass('active').siblings('schedule').removeClass('active')
        var r = $(this).attr('data-id') % 5
        renderContent(r)
    });

    $('body').on('click', '.weapon-rarity schedule', function () {
        if ($(this).hasClass('active')) {
            return
        }
        $(this).addClass('active').siblings('schedule').removeClass('active')
        var weapon_rarity = $(this).attr('data-id')
        $('.weapon-result').empty().render(weaponResult(o, weapon_rarity))
    })

    $('body').on('click', '.Norm', function (p) {
        console.log(1)
        poplayer({
            header: computer_.MiscText.Avatar_Norm_Title[lang] + computer_.MiscText.Avatar_Table_Title_Extra[lang2],
            width: '95%',
            class: 'norm',
            template: [{
                p: computer_.MiscText.Avatar_Norm_Info[lang],
                style: {
                    'line-height': 2,
                }
            }]
        });
    })

    $('body').on('change', '.stat_ver_choose select', function () {
        avatar_stat_ver = $(this).val()
        $('select').val(avatar_stat_ver)
        renderInfo(current_name, current_type)
        $('#h_').html(_AvatarInfoConfig[char_id_list[current_name]].Name + " " + $('.stat_ver_choose select option:selected').html() + computer_.MiscText.Avatar_Table_Title_Extra[lang2])
    })

    $('body').on('change', '.stat_ver_choose_w select', function () {
        weapon_stat_ver = $(this).val()
        $('select').val(weapon_stat_ver)
        skillTemplateAfter(cur_wpn)
        $('select').val(weapon_stat_ver)
        $('#h_').html(cur_wpn.Name + " " + $('.stat_ver_choose_w select option:selected').html() + computer_.MiscText.Avatar_Table_Title_Extra[lang2])
        load_weapon_story_()
    })

    function load_weapon_story_() {
        if (!cur_wpn.StoryCount) return
        $('.story_this').render({
            template: {
                select: '',
                options: opt[cur_wpn.StoryCount][lang],
                class: 'cur_story_ver_select'
            }
        })
        weapon_story_cache[cur_wpn.Story].forEach(function (this_, ind_) {
            $('.story_this').render({
                template: {
                    span: "<br>" + this_,
                    class: 'weapon_story weapon_story' + ind_,
                    style: {
                        display: 'none'
                    }
                },
            })
        })
        $('.weapon_story' + cur_story_ver).show()
    }

    $('body').on('change', '.cur_story_ver_select', function () {
        cur_story_ver = parseInt($(this).val())
        $('.weapon_story').hide()
        $('.weapon_story' + cur_story_ver).show()
    })

    $('body').on('click', '.asc_button', function () {
        popASC_pre($(this).attr('data-id').toString(), $(this).attr('data-ic').toString(), $(this).attr('data-ib').toString())
    })

    function popASC_pre(ascid, ascic, ascib) {
        var mat = acs_cache[ascid]
        if (!mat) return
        poplayer({
            header: ascib + computer_.MiscText.Avatar_Table_Title_Extra[lang2],
            width: '100%',
            class: 'mat-pop',
            template: {
                div: [
                    {
                        img: function (k) {
                            return imgpre + 'homdgcat-res/Gacha/' + ascic.replace("AvatarIcon", "Costume") + '.png'
                        },
                        class: 'gacha',
                        event: {
                            error: function (d) {
                                $(d.sender).hide()
                            }
                        }
                    },
                    {
                        p: ascib,
                        class: 'mat-name_'
                    },
                    {
                        p: mat,
                        class: 'mat-desc_'
                    }
                ],
            }
        })
    }

    $('body').on('click', '.ml_b', function () {
        poplayer({
            header: computer_.MiscText.Avatar_Data_Ball[lang2].replace("<color style='color:#dddddd;'>ⓘ</color> ", "") + computer_.MiscText.Avatar_Table_Title_Extra[lang2],
            width: '90%',
            template: {
                div: computer_.MiscText.Ball_TUT[lang2].replace("\n", "<br>"),
                style: {
                    'margin-top': '20px',
                    'line-height': '2'
                },
                class: 'TUT_Text'
            },
            class: 'TUT'
        })
    })

    $('body').on('click', '.ml_e', function () {
        poplayer({
            header: computer_.MiscText.Avatar_Data_Endure[lang2].replace("<color style='color:#dddddd;'>ⓘ</color> ", "") + computer_.MiscText.Avatar_Table_Title_Extra[lang2],
            width: '90%',
            template: {
                div: computer_.MiscText.Endure_TUT[lang2].replace("\n", "<br>"),
                style: {
                    'margin-top': '20px',
                    'line-height': '2'
                },
                class: 'TUT_Text'
            },
            class: 'TUT'
        })
    })

    $('body').on('click', '.ml_w', function () {
        poplayer({
            header: computer_.MiscText.Avatar_Data_WindZone[lang2].replace("<color style='color:#dddddd;'>ⓘ</color> ", "") + computer_.MiscText.Avatar_Table_Title_Extra[lang2],
            width: '90%',
            template: {
                div: computer_.MiscText.Windzone_TUT[lang2].replace("\n", "<br>"),
                style: {
                    'margin-top': '20px',
                    'line-height': '2'
                },
                class: 'TUT_Text'
            },
            class: 'TUT'
        })
    })

    $('body').on('click', '.showtop', function () {
        showtop = 1 - showtop
        if (showtop) {
            $('.sort').show()
        } else {
            $('.sort').hide()
        }
    })

    $('body').on('dblclick', '.title', function () {
        easymode = 1 - easymode
        if (!easymode) {
            $('.generation').show()
            $('.common-area').show()
        } else {
            $('.generation').hide()
            $('.common-area').hide()
        }
    })

    function returnNormal() {
        $('.content_2').hide()
        $('.content').show()
        $('.scroller').scrollTop($('h3').height())
        window.location.hash = ''
        $('h3 .tlsub').html(computer_.MiscText.Translate_.replaceAll("'>", `${window.location.hash}'>`));
        var tim = setInterval(function () {
            if (begun) {
                $('.changelog select').val(clvers(_VS, 1)[1])
                clearInterval(tim)
            }
        }, 200)
    }
    
    window.onhashchange = function() {
        if (!window.location.hash.includes("_")) {
            returnNormal()
        }
    }

    function update() {
        var ele = document.getElementById('back_1')
        if (!ele) return
        var vo = ele.getBoundingClientRect()
        var top = vo.top
        if (top < 0) {
            $('#back_2').css('display', 'flex')
        } else {
            $('#back_2').hide()
        }
    }

    function clvers(data, oi) {
        if (oi) {
            _data = data
        } else {
            _data = Object.keys(data)
        }
        ver_text = {
            "1": "v1",
            "2": "v2",
            "3": "v3",
            "4": "v4",
            "5": "v5",
            "6": "v6",
            "L": computer_.MiscText.Live_Name[lang3]
        }
        clvers_out = {}
        for (var j = 1; j < _data.length; j++) {
            clvers_out[ver_text[_data[j - 1]] + " - " + ver_text[_data[j]]] = _data[j] + _data[j - 1]
            var _default = _data[j] + _data[j - 1]
            var _default_ = ver_text[_data[j - 1]] + " - " + ver_text[_data[j]]
        }
        return [clvers_out, _default, _default_]
    }

    function changes_avatar(codename, v1, v2) {

        var show_1 = ["A", "E", "Q", "P"]
        var show_2 = ["P1", "P2", "P3"]
        var show_3 = ["C1", "C2", "C3", "C4", "C5", "C6"]

        var out = []

        battle_old = _AvatarSkillPConfig[codename].Ver[v1].BattleSkills
        battle_new = _AvatarSkillPConfig[codename].Ver[v2].BattleSkills

        for (const j in battle_new) {
            paramdesc_old = get_paramdesc(battle_old[j]).join("<br>")
            paramdesc_new = get_paramdesc(battle_new[j]).join("<br>")
            param_change = ""
            if (paramdesc_old != paramdesc_new) {
                param_diff = dif(paramdesc_old, paramdesc_new)
                param_diff.forEach(function (u) {
                    if (u.added) {
                        param_change += "<span style='background-color:#006600'>" + u.value + "</span> "
                    } else if (u.removed) {
                        if (param_diff.length < 20) param_change += "<span style='background-color:#880000'>" + u.value + "</span> "
                    } else {
                        param_change += u.value
                    }
                })
            }
            desc_diff = dif(battle_old[j].Desc.replaceAll("<br>", "$"), battle_new[j].Desc.replaceAll("<br>", "$"))
            desc_change = ""
            desc_diff.forEach(function (u) {
                if (u.added) {
                    desc_change += "<span style='background-color:#006600'>" + u.value + "</span>"
                } else if (u.removed) {
                    if (desc_diff.length < 20) desc_change += "<span style='background-color:#880000'><del>" + u.value + "</del></span>"
                } else {
                    desc_change += u.value
                }
            })
            if (battle_old[j].Desc == battle_new[j].Desc) desc_change = ""
            param_change = param_change.replaceAll("colorstyle", "color style")
            desc_change = desc_change.replaceAll("colorstyle", "color style")
            if (param_change.length || desc_change.length) {
                if (param_change.length && desc_change.length) {
                    out.push({
                        "N": "<color style='color:#f29e38'>" + show_1[j] + "</color> " + battle_new[j].Name + " +",
                        "V": (param_change + "<br><br>" + desc_change).replaceAll("$", "<br>"),
                    })
                } else {
                    out.push({
                        "N": "<color style='color:#f29e38'>" + show_1[j] + "</color> " + battle_new[j].Name + " +",
                        "V": (param_change + desc_change).replaceAll("$", "<br>"),
                    })
                }
            }
        }

        passive_old = _AvatarSkillPConfig[codename].Ver[v1].PassiveSkills
        passive_new = _AvatarSkillPConfig[codename].Ver[v2].PassiveSkills

        for (const j in passive_new) {
            passive_change = ""
            passive_diff = dif(passive_old[j].Desc.replaceAll("<br>", "$"), passive_new[j].Desc.replaceAll("<br>", "$"))
            passive_diff.forEach(function (u) {
                if (u.added) {
                    passive_change += "<span style='background-color:#006600'>" + u.value + "</span>"
                } else if (u.removed) {
                    if (passive_diff.length < 20) passive_change += "<span style='background-color:#880000'><del>" + u.value + "</del></span>"
                } else {
                    if (passive_diff.length > 1) {
                        passive_change += u.value
                    }
                }
            })
            if ((passive_diff.length >= 20) && (!passive_change.includes("<br>"))) {
                passive_change = passive_old[j].Desc + "<br><color style='color:#f29e38'>↓↓</color><br>" + passive_new[j].Desc
            }
            if (passive_old[j].Desc == passive_new[j].Desc) passive_change = ""
            passive_change = passive_change.replaceAll("colorstyle", "color style")
            if (passive_change.length) {
                out.push({
                    "N": "<color style='color:#f29e38'>" + show_2[j] + "</color> " + passive_new[j].Name + " +",
                    "V": passive_change.replaceAll("$", "<br>")
                })
            }
        }

        const_old = _AvatarSkillPConfig[codename].Ver[v1].Constellations
        const_new = _AvatarSkillPConfig[codename].Ver[v2].Constellations

        for (const j in const_new) {
            const_change = ""
            const_diff = dif(const_old[j].Desc.replaceAll("<br>", "$"), const_new[j].Desc.replaceAll("<br>", "$"))
            const_diff.forEach(function (u) {
                if (u.added) {
                    const_change += "<span style='background-color:#006600'>" + u.value + "</span>"
                } else if (u.removed) {
                    if (const_diff.length < 20) const_change += "<span style='background-color:#880000'><del>" + u.value + "</del></span>"
                } else {
                    if (const_diff.length > 1) {
                        const_change += u.value
                    }
                }
            })
            if ((const_diff.length >= 20) && (!const_change.includes("<br>"))) {
                const_change = const_old[j].Desc + "<br><color style='color:#f29e38'>↓↓</color><br>" + const_new[j].Desc
            }
            if (const_old[j].Desc == const_new[j].Desc) const_change = ""
            const_change = const_change.replaceAll("colorstyle", "color style")
            if (const_change.length) {
                out.push({
                    "N": "<color style='color:#f29e38'>" + show_3[j] + "</color> " + const_new[j].Name + " +",
                    "V": const_change.replaceAll("$", "<br>")
                })
            }
        }

        return out

    }

    function get_paramdesc(skillobj) {
        if (lang3 == "CH" || lang3 == "JP") {
            var s1 = "："
            var s2 = "；"
        } else {
            var s1 = " : "
            var s2 = " ;"
        }
        var out = []
        for (const j in skillobj.ParamDesc) {
            if (skillobj.ParamDesc[j].ParamLevelList.length > 9) {
                out.push(skillobj.ParamDesc[j].Desc + s1 + skillobj.ParamDesc[j].ParamLevelList[9] + s2)
            } else {
                out.push(skillobj.ParamDesc[j].Desc + s1 + skillobj.ParamDesc[j].ParamLevelList[0] + s2)
            }
        }
        if (skillobj.Lock) {
            out.push(computer_.MiscText.Avatar_ExtraParamName_Lock[lang2] + s1 + skillobj.Lock + s2)
        }
        return out
    }

    $('body').on('change', '.cl_choose select', function () {
        $('.delete').remove()
        var new_ver = $('.cl_choose select').val()
        var need_render = changes_avatar(cur_avatar_name, new_ver.substring(1, 2), new_ver.substring(0, 1))
        need_render.forEach(function (w) {
            $('.a_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `homdgcat-res/Avatar/UI_AvatarIcon_${cur_avatar_name}.png`,
                                class: 'head_left',
                                event: {
                                    error: function (d) {
                                        $(d.sender).hide()
                                    }
                                }
                            },
                            {
                                p: w.N,
                                class: 'head_right hr_1'
                            }
                        ],
                        class: 'a_section_head head_withimg'
                    },
                    {
                        div: w.V,
                        class: 'a_section_content '
                    }
                ],
                class: 'a_section delete'
            })
        })
    })

    $('body').on('click', '.delete .a_section_head', function () {
        $(this).siblings(".a_section_content").toggle()
    })

});