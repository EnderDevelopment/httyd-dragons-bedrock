# Dragon Texture Slots

Each dragon client entity expects one PNG at:

    HTTYD_RP/textures/entity/dragons/<species>.png

Texture size must match the model's `texture_width` x `texture_height`
(shared model: 64x64). UV layout follows the bones in
`HTTYD_RP/models/entity/dragon.geo.json`:

- body        [0,0]    5x4x10
- chest       [0,14]   4x2x7
- neck1/neck2 [20,0]
- head        [0,22]
- jaw         [0,30]
- tail1/tail2/tail_tip
- wing_arm_left/right, wing_finger, wing_membrane
- leg_left/right

To support multiple skins per species, list them in that entity's
`textures` object and switch via a render controller with a
`variant` or `skin_id` molang expression. Until PNGs are added the
dragons will render invisible.
