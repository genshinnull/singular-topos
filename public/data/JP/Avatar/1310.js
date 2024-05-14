// Auto Generated

var _avatarskill_ = {
    "131001": {
        "v1": {
            "Name": "Order: Flare Propulsion",
            "MaxLevel": 9,
            "Type": "Basic ATK",
            "Tag": "Single Target",
            "Desc": "Deals Fire DMG equal to @ <b>#1[p]</b> # of SAM's ATK to a single target enemy.",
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
            "Icon": "SkillIcon_1310_Normal"
        },
        "v2": {
            "Name": "コマンド-フラッシュオーバー推進",
            "MaxLevel": 9,
            "Type": "通常攻撃",
            "Tag": "単体攻撃",
            "Desc": "指定した敵単体に装甲「サム」の攻撃力@ <b>#1[p]</b> #分の炎属性ダメージを与える。",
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
            "Icon": "SkillIcon_1310_Normal"
        }
    },
    "131002": {
        "v1": {
            "Name": "Order: Aerial Bombardment",
            "MaxLevel": 15,
            "Type": "Skill",
            "Tag": "Single Target",
            "Desc": "Consumes SAM's HP equal to  <b>#2[p]</b>  of SAM's Max HP and regenerates a fixed amount of Energy equal to  <b>#2[p]</b>  of SAM's Max Energy. Deals Fire DMG equal to @ <b>#1[p]</b> # of SAM's ATK to a single target enemy. If the current HP is not sufficient, then SAM's HP is reduced to 1 when using this Skill.",
            "Params": [
                [
                    1.25,
                    0.5
                ],
                [
                    1.375,
                    0.5
                ],
                [
                    1.5,
                    0.5
                ],
                [
                    1.625,
                    0.5
                ],
                [
                    1.75,
                    0.5
                ],
                [
                    1.875,
                    0.5
                ],
                [
                    2.03125,
                    0.5
                ],
                [
                    2.1875,
                    0.5
                ],
                [
                    2.34375,
                    0.5
                ],
                [
                    2.5,
                    0.5
                ],
                [
                    2.625,
                    0.5
                ],
                [
                    2.75,
                    0.5
                ],
                [
                    2.875,
                    0.5
                ],
                [
                    3.0,
                    0.5
                ],
                [
                    3.125,
                    0.5
                ]
            ],
            "BP": -1,
            "SPAdd": 0,
            "AttackType": "BPSkill",
            "Stance": [
                2.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_BP"
        },
        "v2": {
            "Name": "コマンド-天火轟撃",
            "MaxLevel": 15,
            "Type": "戦闘スキル",
            "Tag": "単体攻撃",
            "Desc": "自身の最大HP <b>#2[p]</b> 分のHPを消費し、自身の最大EP <b>#2[p]</b> 分のEPを回復する。指定の敵単体に装甲「サム」の攻撃力@ <b>#1[p]</b> #分の炎属性ダメージを与える。残りHPが足りない場合、戦闘スキルを発動する時、装甲「サム」の残りHPが1になる。",
            "Params": [
                [
                    1.25,
                    0.5
                ],
                [
                    1.375,
                    0.5
                ],
                [
                    1.5,
                    0.5
                ],
                [
                    1.625,
                    0.5
                ],
                [
                    1.75,
                    0.5
                ],
                [
                    1.875,
                    0.5
                ],
                [
                    2.03125,
                    0.5
                ],
                [
                    2.1875,
                    0.5
                ],
                [
                    2.34375,
                    0.5
                ],
                [
                    2.5,
                    0.5
                ],
                [
                    2.625,
                    0.5
                ],
                [
                    2.75,
                    0.5
                ],
                [
                    2.875,
                    0.5
                ],
                [
                    3.0,
                    0.5
                ],
                [
                    3.125,
                    0.5
                ]
            ],
            "BP": -1,
            "SPAdd": 0,
            "AttackType": "BPSkill",
            "Stance": [
                2.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_BP"
        }
    },
    "131003": {
        "v1": {
            "Name": "Firefly Type-IV: Complete Combustion",
            "MaxLevel": 15,
            "Type": "Ultimate",
            "Tag": "Enhance",
            "Desc": "Upon entering the Complete Combustion state, Advances SAM's Action by  <b>100%</b>  and gains Enhanced Basic ATK and Enhanced Skill. While in Complete Combustion, increases SPD by @ <b>#3[f]</b> #, and when using the Enhanced Basic ATK or Enhanced Skill, increases SAM's Weakness Break efficiency by  <b>#2[p]</b> , increases the DMG the <u>Weakness Broken</u> enemy target receives by @ <b>#1[p]</b> #, lasting until the current attack ends.<br>A countdown timer for the Complete Combustion state appears on the Action Order. When the countdown turn starts, SAM exits the Complete Combustion state. The countdown has a fixed SPD of  <b>#4[f]</b> .<br>SAM cannot use Ultimate while in Complete Combustion.<br><br>@<b>Weakness Break State</b>#<br>When enemy targets' Toughness is reduced to 0, they will enter the Weakness Break State, which delays their actions.",
            "Params": [
                [
                    0.072,
                    0.5,
                    25.0,
                    90.0
                ],
                [
                    0.0768,
                    0.5,
                    27.5,
                    90.0
                ],
                [
                    0.0816,
                    0.5,
                    30.0,
                    90.0
                ],
                [
                    0.0864,
                    0.5,
                    32.5,
                    90.0
                ],
                [
                    0.0912,
                    0.5,
                    35.0,
                    90.0
                ],
                [
                    0.096,
                    0.5,
                    37.5,
                    90.0
                ],
                [
                    0.102,
                    0.5,
                    40.625,
                    90.0
                ],
                [
                    0.108,
                    0.5,
                    43.75,
                    90.0
                ],
                [
                    0.114,
                    0.5,
                    46.875,
                    90.0
                ],
                [
                    0.12,
                    0.5,
                    50.0,
                    90.0
                ],
                [
                    0.1248,
                    0.5,
                    52.5,
                    90.0
                ],
                [
                    0.1296,
                    0.5,
                    55.0,
                    90.0
                ],
                [
                    0.1344,
                    0.5,
                    57.5,
                    90.0
                ],
                [
                    0.1392,
                    0.5,
                    60.0,
                    90.0
                ],
                [
                    0.144,
                    0.5,
                    62.5,
                    90.0
                ]
            ],
            "BP": 0,
            "SPAdd": 5.0,
            "SPNeed": 240.0,
            "AttackType": "Ultra",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Ultra"
        },
        "v2": {
            "Name": "ホタルIV型-完全燃焼",
            "MaxLevel": 15,
            "Type": "必殺技",
            "Tag": "強化",
            "Desc": "「完全燃焼」状態に入り、自身の行動順が <b>100%</b> 早まる。通常攻撃と戦闘スキルはそれぞれ「ホタルIV型-底火斬撃」と「ホタルIV型-死星オーバーロード」に強化される。「完全燃焼」状態中は速度+@ <b>#3[f]</b> #。また、「ホタルIV型-底火斬撃」または「ホタルIV型-死星オーバーロード」を発動する時、自身の弱点撃破効率+ <b>#2[p]</b> 、<u>弱点撃破状態</u>の敵が被ダメージ+@ <b>#1[p]</b> #、その回の攻撃が終了するまで継続。<br>アクションバーに「完全燃焼」のカウントダウンが出現する。カウントダウンのターンが回ってきた時、装甲「サム」は「完全燃焼」状態を解除する。カウントダウンの速度は <b>#4[f]</b> に固定される。<br>「完全燃焼」状態の装甲「サム」は必殺技を発動できない。<br><br>@<b>弱点撃破状態</b>#<br>敵の靭性が0まで削られた時に入る特殊状態。この状態になった敵は行動順が遅延する。",
            "Params": [
                [
                    0.072,
                    0.5,
                    25.0,
                    90.0
                ],
                [
                    0.0768,
                    0.5,
                    27.5,
                    90.0
                ],
                [
                    0.0816,
                    0.5,
                    30.0,
                    90.0
                ],
                [
                    0.0864,
                    0.5,
                    32.5,
                    90.0
                ],
                [
                    0.0912,
                    0.5,
                    35.0,
                    90.0
                ],
                [
                    0.096,
                    0.5,
                    37.5,
                    90.0
                ],
                [
                    0.102,
                    0.5,
                    40.625,
                    90.0
                ],
                [
                    0.108,
                    0.5,
                    43.75,
                    90.0
                ],
                [
                    0.114,
                    0.5,
                    46.875,
                    90.0
                ],
                [
                    0.12,
                    0.5,
                    50.0,
                    90.0
                ],
                [
                    0.1248,
                    0.5,
                    52.5,
                    90.0
                ],
                [
                    0.1296,
                    0.5,
                    55.0,
                    90.0
                ],
                [
                    0.1344,
                    0.5,
                    57.5,
                    90.0
                ],
                [
                    0.1392,
                    0.5,
                    60.0,
                    90.0
                ],
                [
                    0.144,
                    0.5,
                    62.5,
                    90.0
                ]
            ],
            "BP": 0,
            "SPAdd": 5.0,
            "SPNeed": 240.0,
            "AttackType": "Ultra",
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Ultra"
        }
    },
    "131004": {
        "v1": {
            "Name": "Chrysalid Pyronexus",
            "MaxLevel": 15,
            "Type": "Talent",
            "Tag": "Talent",
            "Desc": "The lower the HP, the lower the DMG received. When HP is  <b>#3[p]</b>  or lower, the DMG Reduction reaches its maximum effect, reducing up to a maximum of @ <b>#1[p]</b> #. During the Complete Combustion, the DMG Reduction remains at its maximum effect, and the Effect RES increases by @ <b>#4[p]</b> #.<br>If Energy is lower than  <b>#2[p]</b>  when the battle starts, regenerates Energy to  <b>#2[p]</b> . Once Energy is regenerated to its maximum, dispels all <u>debuffs</u> on SAM.<br><br>@<b>Debuff</b>#<br>Debuffs are negative status effects that render units weaker. Unless otherwise specified, debuffs can be dispelled.",
            "Params": [
                [
                    0.2,
                    0.5,
                    0.2,
                    0.1
                ],
                [
                    0.22,
                    0.5,
                    0.2,
                    0.115
                ],
                [
                    0.24,
                    0.5,
                    0.2,
                    0.13
                ],
                [
                    0.26,
                    0.5,
                    0.2,
                    0.145
                ],
                [
                    0.28,
                    0.5,
                    0.2,
                    0.16
                ],
                [
                    0.3,
                    0.5,
                    0.2,
                    0.175
                ],
                [
                    0.325,
                    0.5,
                    0.2,
                    0.19375
                ],
                [
                    0.35,
                    0.5,
                    0.2,
                    0.2125
                ],
                [
                    0.375,
                    0.5,
                    0.2,
                    0.23125
                ],
                [
                    0.4,
                    0.5,
                    0.2,
                    0.25
                ],
                [
                    0.42,
                    0.5,
                    0.2,
                    0.265
                ],
                [
                    0.44,
                    0.5,
                    0.2,
                    0.28
                ],
                [
                    0.46,
                    0.5,
                    0.2,
                    0.295
                ],
                [
                    0.48,
                    0.5,
                    0.2,
                    0.31
                ],
                [
                    0.5,
                    0.5,
                    0.2,
                    0.325
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Passive"
        },
        "v2": {
            "Name": "ホタル式源火中枢",
            "MaxLevel": 15,
            "Type": "天賦",
            "Tag": "天賦",
            "Desc": "残りHPが少ないほど被ダメージがダウンする。残りHPが <b>#3[p]</b> 以下になるとダメージ軽減効果は最大値に達し、最大で被ダメージ-@ <b>#1[p]</b> #。「完全燃焼」状態中、ダメージ軽減効果は最大値を維持し、効果抵抗+@ <b>#4[p]</b> #。<br>戦闘開始時にEPが <b>#2[p]</b> 未満の場合、EPを <b>#2[p]</b> まで回復する。EPが上限まで回復すると、自身が持つ<u>デバフ</u>をすべて解除する。<br><br>@<b>デバフ</b>#<br>戦闘に不利な効果をもたらす持続状態。特殊な説明がない限り解除可能。",
            "Params": [
                [
                    0.2,
                    0.5,
                    0.2,
                    0.1
                ],
                [
                    0.22,
                    0.5,
                    0.2,
                    0.115
                ],
                [
                    0.24,
                    0.5,
                    0.2,
                    0.13
                ],
                [
                    0.26,
                    0.5,
                    0.2,
                    0.145
                ],
                [
                    0.28,
                    0.5,
                    0.2,
                    0.16
                ],
                [
                    0.3,
                    0.5,
                    0.2,
                    0.175
                ],
                [
                    0.325,
                    0.5,
                    0.2,
                    0.19375
                ],
                [
                    0.35,
                    0.5,
                    0.2,
                    0.2125
                ],
                [
                    0.375,
                    0.5,
                    0.2,
                    0.23125
                ],
                [
                    0.4,
                    0.5,
                    0.2,
                    0.25
                ],
                [
                    0.42,
                    0.5,
                    0.2,
                    0.265
                ],
                [
                    0.44,
                    0.5,
                    0.2,
                    0.28
                ],
                [
                    0.46,
                    0.5,
                    0.2,
                    0.295
                ],
                [
                    0.48,
                    0.5,
                    0.2,
                    0.31
                ],
                [
                    0.5,
                    0.5,
                    0.2,
                    0.325
                ]
            ],
            "BP": 0,
            "SPAdd": 0,
            "Stance": [
                0.0,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Passive"
        }
    },
    "131006": {
        "v1": {
            "Name": "Attack",
            "MaxLevel": 1,
            "Type": "",
            "Tag": "",
            "Desc": "Attacks an enemy, and when the battle starts, reduces their Toughness of the corresponding Type.",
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
            "Icon": "SkillIcon_1310_Normal"
        },
        "v2": {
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
            "Icon": "SkillIcon_1310_Normal02"
        }
    },
    "131007": {
        "v1": {
            "Name": "Δ Order: Meteoric Incineration",
            "MaxLevel": 1,
            "Type": "Technique",
            "Tag": "",
            "Desc": "Leaps into the air and moves without restrictions for  <b>#1[f]</b>  seconds, which can be ended early by launching a Plunging Attack. When this duration ends, SAM descends and immediately attacks all enemies within a set area. At the start of each wave, applies a Fire Weakness to enemies without one, lasting for  <b>#3[f]</b>  turn(s). Then, deals Fire DMG equal to  <b>#2[p]</b>  of SAM's ATK to all enemies.",
            "Params": [
                [
                    5.0,
                    2.0,
                    2.0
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
            "Icon": "SkillIcon_1310_Maze"
        },
        "v2": {
            "Name": "Δコマンド-焦土隕撃",
            "MaxLevel": 1,
            "Type": "秘技",
            "Tag": "",
            "Desc": "空中に跳躍して自由に移動できる。 <b>#1[f]</b> 秒間継続。空中から落下攻撃を発動すると継続時間を早く終了させられる。持続時間終了後、直ちに着地し、一定範囲内のすべての敵を攻撃する。各ウェーブ開始時に炎属性の弱点を持たない敵に炎属性の弱点を付与する。 <b>#3[f]</b> ターン持続。この後、敵全体に装甲「サム」の攻撃力の <b>#2[p]</b> の炎属性ダメージを与える。",
            "Params": [
                [
                    5.0,
                    2.0,
                    2.0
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
            "Icon": "SkillIcon_1310_Maze"
        }
    },
    "131009": {
        "v1": {
            "Name": "Firefly Type-IV: Deathstar Overload",
            "MaxLevel": 15,
            "Type": "Skill",
            "Tag": "Blast",
            "Desc": "Restores HP by an amount equal to  <b>#3[p]</b>  of this unit's Max HP. Applies Fire Weakness to a single target enemy if it does not already have one, lasting for  <b>#4[f]</b>  turn(s). Deals Fire DMG equal to  <b>#5[f]</b>  × Break Effect + @ <b>#1[p]</b> # of SAM's ATK to the target enemy. At the same time, deals Fire DMG equal to  <b>#6[f]</b>  × Break Effect + @ <b>#2[p]</b> # of SAM's ATK to adjacent targets. The Break Effect taken into the calculation is capped at  <b>#7[p]</b> .",
            "Params": [
                [
                    2.4,
                    1.2,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.56,
                    1.28,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.72,
                    1.36,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.88,
                    1.44,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.04,
                    1.52,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.2,
                    1.6,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.4,
                    1.7,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.6,
                    1.8,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.8,
                    1.9,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.0,
                    2.0,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.16,
                    2.08,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.32,
                    2.16,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.48,
                    2.24,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.64,
                    2.32,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.8,
                    2.4,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ]
            ],
            "BP": -1,
            "SPAdd": 0,
            "AttackType": "BPSkill",
            "Stance": [
                3.0,
                0.0,
                1.5
            ],
            "Icon": "SkillIcon_1310_BP02"
        },
        "v2": {
            "Name": "ホタルIV型-死星オーバーロード",
            "MaxLevel": 15,
            "Type": "戦闘スキル",
            "Tag": "拡散攻撃",
            "Desc": "自身の最大HP <b>#3[p]</b> 分のHPを回復する。指定した敵単体が炎属性の弱点を持っていない場合、相手に炎属性弱点を付与する、 <b>#4[f]</b> ターン継続。このターゲットに装甲「サム」の攻撃力（ <b>#5[f]</b> ×撃破特効+@ <b>#1[p]</b> #）分の炎属性ダメージを与え、隣接する敵に装甲「サム」の攻撃力（ <b>#6[f]</b> ×撃破特効+@ <b>#2[p]</b> #）の炎属性ダメージを与える。撃破特効は最大で <b>#7[p]</b> までカウントされる。",
            "Params": [
                [
                    2.4,
                    1.2,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.56,
                    1.28,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.72,
                    1.36,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    2.88,
                    1.44,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.04,
                    1.52,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.2,
                    1.6,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.4,
                    1.7,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.6,
                    1.8,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    3.8,
                    1.9,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.0,
                    2.0,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.16,
                    2.08,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.32,
                    2.16,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.48,
                    2.24,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.64,
                    2.32,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ],
                [
                    4.8,
                    2.4,
                    0.35,
                    2.0,
                    0.5,
                    0.25,
                    3.6
                ]
            ],
            "BP": -1,
            "SPAdd": 0,
            "AttackType": "BPSkill",
            "Stance": [
                3.0,
                0.0,
                1.5
            ],
            "Icon": "SkillIcon_1310_BP02"
        }
    },
    "131008": {
        "v1": {
            "Name": "Firefly Type-IV: Pyrogenic Decimation",
            "MaxLevel": 9,
            "Type": "Basic ATK",
            "Tag": "Single Target",
            "Desc": "Restores HP by an amount equal to  <b>#2[p]</b>  of this unit's Max HP. Deals Fire DMG equal to @ <b>#1[p]</b> # of SAM's ATK to a single target enemy.",
            "Params": [
                [
                    1.5,
                    0.2
                ],
                [
                    1.7,
                    0.2
                ],
                [
                    1.9,
                    0.2
                ],
                [
                    2.1,
                    0.2
                ],
                [
                    2.3,
                    0.2
                ],
                [
                    2.5,
                    0.2
                ],
                [
                    2.7,
                    0.2
                ],
                [
                    2.9,
                    0.2
                ],
                [
                    3.1,
                    0.2
                ]
            ],
            "BP": 1,
            "SPAdd": 0,
            "AttackType": "Normal",
            "Stance": [
                1.5,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Normal02"
        },
        "v2": {
            "Name": "ホタルIV型-底火斬撃",
            "MaxLevel": 9,
            "Type": "通常攻撃",
            "Tag": "単体攻撃",
            "Desc": "自身の最大HP <b>#2[p]</b> 分のHPを回復する。指定した敵単体に装甲「サム」の攻撃力@ <b>#1[p]</b> #分の炎属性ダメージを与える。",
            "Params": [
                [
                    1.5,
                    0.2
                ],
                [
                    1.7,
                    0.2
                ],
                [
                    1.9,
                    0.2
                ],
                [
                    2.1,
                    0.2
                ],
                [
                    2.3,
                    0.2
                ],
                [
                    2.5,
                    0.2
                ],
                [
                    2.7,
                    0.2
                ],
                [
                    2.9,
                    0.2
                ],
                [
                    3.1,
                    0.2
                ]
            ],
            "BP": 1,
            "SPAdd": 0,
            "AttackType": "Normal",
            "Stance": [
                1.5,
                0.0,
                0.0
            ],
            "Icon": "SkillIcon_1310_Normal02"
        }
    }
}

var _avatarskilltree_ = {
    "1310": {
        "v1": {
            "Add": {
                "BreakDamageAddedRatioBase": 0.373,
                "StatusResistanceBase": 0.18,
                "SpeedDelta": 5.0
            },
            "Tree1": {
                "Name": "Module α: Antilag Outburst",
                "Desc": "While in Complete Combustion, attacking enemies without Fire Weakness can also reduce Toughness by an amount equal to  <b><color style='color:#f29e38'>55.0%</color></b>  of the original ability's Toughness Reduction.",
                "Icon": "SkillIcon_1310_SkillTree1"
            },
            "Tree2": {
                "Name": "Module β: Autoreactive Armor",
                "Desc": "For every  <b><color style='color:#f29e38'>100.0</color></b>  of SAM's ATK that exceeds  <b><color style='color:#f29e38'>2400.0</color></b> , increases SAM's Break Effect by  <b><color style='color:#f29e38'>6.0%</color></b> , up to a maximum increase of  <b><color style='color:#f29e38'>60.0%</color></b> .",
                "Icon": "SkillIcon_1310_SkillTree2"
            },
            "Tree3": {
                "Name": "Module γ: Core Overload",
                "Desc": "If SAM is in Complete Combustion with a Break Effect that is  <b><color style='color:#f29e38'>250.0%</color></b> / <b><color style='color:#f29e38'>360.0%</color></b>  or higher, additionally ignores  <b><color style='color:#f29e38'>30.0%</color></b> / <b><color style='color:#f29e38'>40.0%</color></b>  of the target's DEF when attacking.",
                "Icon": "SkillIcon_1310_SkillTree3"
            }
        },
        "v2": {
            "Add": {
                "BreakDamageAddedRatioBase": 0.373,
                "StatusResistanceBase": 0.18,
                "SpeedDelta": 5.0
            },
            "Tree1": {
                "Name": "αモジュール-アンチラグ飛散",
                "Desc": "「完全燃焼」状態中は炎属性の弱点を持たない敵を攻撃しても靭性を削られる。効果は本来のスキルの削靭値の <b><color style='color:#f29e38'>55.0%</color></b> 。",
                "Icon": "SkillIcon_1310_SkillTree1"
            },
            "Tree2": {
                "Name": "βモジュール-自己制限装甲",
                "Desc": "装甲「サム」の攻撃力が <b><color style='color:#f29e38'>2400.0</color></b> を上回る場合、超過している攻撃力 <b><color style='color:#f29e38'>100.0</color></b> につき、自身の撃破特効+ <b><color style='color:#f29e38'>6.0%</color></b> 。最大で+ <b><color style='color:#f29e38'>60.0%</color></b> 。",
                "Icon": "SkillIcon_1310_SkillTree2"
            },
            "Tree3": {
                "Name": "γモジュール-過負荷コア",
                "Desc": "「完全燃焼」状態で装甲「サム」の撃破特効が <b><color style='color:#f29e38'>250.0%</color></b> / <b><color style='color:#f29e38'>360.0%</color></b> 以上のとき、攻撃時に追加でターゲットの防御力を <b><color style='color:#f29e38'>30.0%</color></b> / <b><color style='color:#f29e38'>40.0%</color></b> 無視する。",
                "Icon": "SkillIcon_1310_SkillTree3"
            }
        }
    }
}

var _avatarrank_ = {
    "131001": {
        "v1": {
            "Rank": 1,
            "Name": "In Reddened Chrysalis, I Once Rest",
            "Desc": "When using the Enhanced Skill, ignores  <b><color style='color:#f29e38'>15.0%</color></b>  of the target's DEF. And the Enhanced Skill does not consume Skill Points.",
            "Icon": "SkillIcon_1310_Rank1"
        },
        "v2": {
            "Rank": 1,
            "Name": "曽て安眠せし赤染の繭",
            "Desc": "「ホタルIV型-死星オーバーロード」を発動する時、ターゲットの防御力を <b><color style='color:#f29e38'>15.0%</color></b> 無視し、SPを消費しない。",
            "Icon": "SkillIcon_1310_Rank1"
        }
    },
    "131002": {
        "v1": {
            "Rank": 2,
            "Name": "From Shattered Sky, I Free Fall",
            "Desc": "When using the Enhanced Basic ATK or the Enhanced Skill in Complete Combustion state to defeat an enemy target or cause them to be Weakness Broken, SAM immediately gains 1 extra turn. This effect can trigger again after  <b><color style='color:#f29e38'>1.0</color></b>  turn(s).",
            "Icon": "SkillIcon_1310_Rank2"
        },
        "v2": {
            "Rank": 2,
            "Name": "砕かれた空より墜落",
            "Desc": "「完全燃焼」状態で「ホタルIV型-底火斬撃」または「ホタルIV型-死星オーバーロード」を発動して敵を倒し、または敵を弱点撃破状態にした時、装甲「サム」が直ちに追加ターンを1獲得する。この効果は <b><color style='color:#f29e38'>1.0</color></b> ターン後に再度発動できる。",
            "Icon": "SkillIcon_1310_Rank2"
        }
    },
    "131003": {
        "v1": {
            "Rank": 3,
            "Name": "Amidst Silenced Stars, I Deep Sleep",
            "Desc": "Skill Lv. +2, up to a maximum of Lv.  <b><color style='color:#f29e38'>15</color></b> .<br>Basic ATK Lv. +1, up to a maximum of Lv.  <b><color style='color:#f29e38'>10</color></b> .",
            "Icon": "SkillIcon_1310_BP"
        },
        "v2": {
            "Rank": 3,
            "Name": "静かな星の川に眠る",
            "Desc": "戦闘スキルのLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。通常攻撃のLv.+1、最大Lv. <b><color style='color:#f29e38'>10</color></b> まで。",
            "Icon": "SkillIcon_1310_BP"
        }
    },
    "131004": {
        "v1": {
            "Rank": 4,
            "Name": "Upon Lighted Firefly, I Soon Gaze",
            "Desc": "While in Complete Combustion, SAM is immune to Crowd Control debuffs. This effect can only trigger  <b><color style='color:#f29e38'>2.0</color></b>  time(s) during each Complete Combustion.",
            "Icon": "SkillIcon_1310_Rank4"
        },
        "v2": {
            "Rank": 4,
            "Name": "いつかホタルの火を<br>目にする",
            "Desc": "「完全燃焼」状態で装甲「サム」が行動制限系のデバフに抵抗できる。この効果は「完全燃焼」状態に入るたびに <b><color style='color:#f29e38'>2.0</color></b> 回のみ発動できる。",
            "Icon": "SkillIcon_1310_Rank4"
        }
    },
    "131005": {
        "v1": {
            "Rank": 5,
            "Name": "From Undreamt Night, I Thence Shine",
            "Desc": "Ultimate Lv. +2, up to a maximum of Lv.  <b><color style='color:#f29e38'>15</color></b> .<br>Talent Lv. +2, up to a maximum of Lv.  <b><color style='color:#f29e38'>15</color></b> .",
            "Icon": "SkillIcon_1310_Ultra"
        },
        "v2": {
            "Rank": 5,
            "Name": "夢のない長い夜から<br>明ける",
            "Desc": "必殺技のLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。天賦のLv.+2、最大Lv. <b><color style='color:#f29e38'>15</color></b> まで。",
            "Icon": "SkillIcon_1310_Ultra"
        }
    },
    "131006": {
        "v1": {
            "Rank": 6,
            "Name": "In Finalized Morrow, I Full Bloom",
            "Desc": "While in Complete Combustion, increases SAM's Fire RES PEN by  <b><color style='color:#f29e38'>12.0%</color></b> . When using the Enhanced Basic ATK or Enhanced Skill, increases the Weakness Break efficiency by  <b><color style='color:#f29e38'>50.0%</color></b> .",
            "Icon": "SkillIcon_1310_Rank6"
        },
        "v2": {
            "Rank": 6,
            "Name": "最後の明日に咲き誇る",
            "Desc": "「完全燃焼」状態中、装甲「サム」の炎属性耐性貫通+ <b><color style='color:#f29e38'>12.0%</color></b> 。「ホタルIV型-底火斬撃」または「ホタルIV型-死星オーバーロード」を発動する時、弱点撃破効率+ <b><color style='color:#f29e38'>50.0%</color></b> 。",
            "Icon": "SkillIcon_1310_Rank6"
        }
    }
}

var _story_ = {
    "1310": []
}

var _voice_ = {
    "1310": []
}

var _notes_ = {
    "1310": [
        "Trace #2's ATK conversion to Break Effect does not include ATK converted by ratio from another source. That is, it will not include ATK boosts from Robin's Ultimate or the Hunt blessing Blessed Bow and Arrow.",
        "Under Complete Combustion, the 12% increased DMG to Weakness Broken enemies is added to the <b>defender's DMG taken multiplier</b>. The CN description is incorrect; the EN description is correct. This error has been officially corrected in v2.",
        "The direct DMG that Sam deals do not count as Break DMG. Super Break DMG counts as Break DMG. The relic set Iron Cavalry Against the Scourge will only let Sam's ordinary Break DMG and Super Break DMG ignore DEF."
    ]
}

var _adiff_ = {
    "1310": {
        "v2": [
            "``Eidolon $2`Fixed the bug where the extra turn can still be gained from triggering a Break or Kill while not performing Enhanced Basic ATK and Enhanced Skill."
        ]
    }
}