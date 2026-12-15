module

public import EpsNetsAnalysis.Transversals.Remaining.Colour

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap.Single
open CliqueMask
set_option maxRecDepth 32000
set_option maxHeartbeats 32000000

-- 每行的置位表示仍可能相容的邻居，矩形与行的对应另行核对。
def graph : List ℕ := [
  0x7ffffffffffff8003bc100003fff3ffc100001fffffffffb47fffff80000007ffc2000000,
  0x7fffffffffffd000034000003fff7ffc1b4001fffc3fffd807fffffc0000007ffe2000000,
  0x7ffffffffffffb003fdf90003ffc2598000001fffffffffb67fffec00000007e400000000,
  0x7ffffffffffff9003fcf90003ffd2fbc000001fffffffffa47fffc400000007e400000000,
  0x7fffffffffffd0002bc500003ffd3ffc180001ffffbfffd207fffc400000007fc00000000,
  0x7fffffffffffd00003c100003fff3ffc1b4001ffe03ffa0007fffc400000007fc00000000,
  0x7ffffffffffff8003fcf90003ffd2fbc180001fffffffbd207ffb0000000007c000000000,
  0x7fffffffffffd0002bcf90003ffd3ffc1b4001fff03ffa0007ffa0000000007c400000000,
  0x7fffffffffffff403ffff31037fc2498000001fffffffffb6ffe200000000070000000000,
  0x7ffffffffffff9003fdf911037fc2dbc100001fffffffbf207fc200000000070000000000,
  0x7fffffffffffd8003fcf91003ffd3ffc1b6001fff03fe20007ec000000000070000000000,
  0x7ffffffffffff8003fdf911037fc2dbc1a0001fff03fe20007a8000000000040000000000,
  0x7fffffffffffd8003fcf911037fc2fbc1b7001ffe03fc0000788000000000050000000000,
  0x7fffffffffffff003fffb31153fc259c000001fffffff3c247a8000000000000000000000,
  0x7ffffffffffff9003fdfb11177fc2fbc1b7803fffaffe2000708000000000040000000000,
  0x7ffffffffffffb003fffb33157fc2dbc1b78c7fffaffc0000408000000000000000000000,
  0x7ff3ffffffffffc03ffff73143fc2400000003fffffffbf3ff28000000000000000000000,
  0x7ff17fffffffffc83fffff73c3d4200000004ffffffffbfbfc00000000010000000000000,
  0x7ffbffffffffff403ffff773d3fc25bc1b78dfffffffe3e26400000000000000000000000,
  0x7fb1ffffffffffc83fffffffc3fc259c1b78fffffffde3e36c00000000000000000000000,
  0x7f907ffffeeffff8bfffffffc0d400000008fffffffffbfbfc00000000010000000000000,
  0x7f807ffffe63fff8ffffffffc04000000019fffffffff3fbf800000000150100000000000,
  0x7f907ffffffffff8ffffffffc1d424000b7bfffffffde3f3f800000000010000000000000,
  0x7e907fffffffffd8ffffffffc3f4249c1b79fffffffc00827800000000000000000000000,
  0x7e807ffffeeffffcffffffffc0d4249c1b7bffffffe003a37800000000010000000000000,
  0x7e807ffff620ffffffffffffc0000000037ffffffffdfbfff8000000101f6780000000003,
  0x7e007fffb621ffffffffffffc00000001b7bffffffe5e3f3f800000000170380000000000,
  0x76007fffb663ffffffffffffc04000041b7fffefffc043f3f800000000050380000000000,
  0x72007fffb663ffffffffffffc054249c1bffff027fc000837800000000010100000000000,
  0x72007fefb221ffffffffffffc040249c1bfffe037fc001a3f800000000050380000000002,
  0x72007fefb200ffffffffffffc00000001b7fffffffc5f3fbf8000000101f6780000000003,
  0x72007fefb220ffffffffffffc00000041bffffffffc0e3f3f8000000001f6780000000003,
  0x700077efb220ffffffffffffc000000c1bfffe0fffc043f3f800000000176780000000003,
  0x500077e7b220ffffffffffffc000049c3ffffe037fc003b3f800000000176780000000003,
  0x76007fefa000ffffffffffffc00000003bfffffffff5fbfff8000000f09fff800000000bf,
  0x700077e7a000ffffffffffffc00000043bffffffffc5f3fbf8000000101fef80000000033,
  0x500065e7a000ffffffffffffc000000c3ffffe0fffc043fbf8000000101fef80000000033,
  0x500065e7a000ffffffffffffc000009c3ffffe037fc003f3f8000000101fef8000000003f,
  0x500065e30000ffffffffffffc00000043ffffeffffc5f3fff8000000509fff800000000ff,
  0x500021e10000ffffffffffffc000009c7ffffe03ffc0c3fbf8000000509fff800000000ff,
  0x700075e10000ffffffffffffc00000047fffffffffe5fbfff8000000f1bfff800000017ff,
  0x500021a00000ffffffffffffc000009cfffffe0fffc5f3fff8000000f0bfff800000007ff,
  0x400000000000ffffffffffffc00000bcfffffe0fffc5fbfff8000000f1ffff80000005fff,
  0x7fffffffffff0000000000003ffffffc1f7801ff803ffc0007fffffc0000007ffee000000,
  0x7fffffffffff0000000000003ffffffc9ff8c1ff803ffc0007fffffc0000007fffe200000,
  0x7fffffffffff0000000000003ffffffc9f78c1ff803fe80007ffff7c0000007ffee000000,
  0x7fffffffffff0000000000003ffffffc1f78c1ff003fc80007fffc680000007ffc2000000,
  0x7fffffffffff0000014100003fff7ffc1b7881ff803ff80007fffc480000007fc00000000,
  0x7fffffffffffd0002bc590003fff3ffc1b78c1ff803fe00007ffe0000000007c400000000,
  0x7fffffffffff0000004000003fff7ffc1f78c1fe003fc00007fff0480000007ffc2000000,
  0x7fffffffffff0000004000003ffffffc1f78c7fc003f800007fff0480000007ffc2000000,
  0x7fffffffffff000003c591117fff7ffc1f78c7fc003f800007ffe0000000007fc00000000,
  0x7fffffffffff000000000011ffffffffbff9dffc003f8c0007ffffff0000007ffff720000,
  0x7fffffffffff0000004000117ffffffc9ff8d7fc003f000007fff8680000007ffc6000000,
  0x7fffffffffff000000001113fffffffebff9fff0003e000007fff86c0000007ffee200000,
  0x7fffffffffff000001459113fffffffc9ff9dffc003e000007ffc0000000007fcc2000000,
  0x7fffffffffff00000047933ffffffffcbff9fff0003e000007ffc0480000007ffc6200000,
  0x7fffffffffffd8003fcf91117ffd3ffc1b78c7ff803fc00007ec800000000070000000000,
  0x7ffffffffffff9003fdfb333f7fd3ffc1b78dfff003d00000608000000000040000000000,
  0x7fffffffffff10002fcfb133ffff7ffc1f78dffc003e000007ec80000000007c400000000,
  0x7fffffffffffd8003fdff337fffd3ffc1ff8fff0003c00000408000000000050000000000,
  0x7fffffffffffff483ffffffff7fc2ffc1b79fffc02fc00006400000000000000000000000,
  0x7ffffffffffff9003ffff77ff7fd3ffc1ff9fff0003800000400000000000000000000000,
  0x7fb3ffffffffff48ffffffffd7fc3ffc1ffbffc0007000000000000000000000000000000,
  0x7fffffffffff00000bcfb37ffffffffcbff9fff0003c000007cfc0000000007fc42000000,
  0x7fffffffffff10003fdff77fffff7ffc1ff9fff0003800000408000000000070400000000,
  0x7fffffffffff00006fdff7fffffffffcbfffffc000380000040880000000007c400000000,
  0x7ffffffffffffb59ffffffffffff7ffcbfffffc0003800000408000000000070400000000,
  0x7e907fffffffffffffffffffc3fc25bc1fffffe01bf000027800000000010000000000000,
  0x7e91ffffffffffffffffffffd3fc2ffc3fffff0003c000006800000000010000000000000,
  0x72007fefb667ffffffffffffc0d425bc3ffffe007fc000837800000000050380000000002,
  0x500077e7b221ffffffffffffc05424bc3ffffe007fc001a3f800000000176f80000000003,
  0x50007feff67fffffffffffffc3d427fc3ffffe0003c000027800000000010380000000003,
  0x100067e7b267ffffffffffffc0d425fcbffffe0013c000037800000000070780000000003,
  0x25e7b223ffffffffffffc05425fcfffffe001fc00003f800000000176f8000000003f,
  0x76b7fffffffffffffffffffff7fd7ffcfffffe0000c000006800000000010180000000007,
  0x100077effeffffffffffffffc3fc2ffcbffffe0003c000007800000000010380000000003,
  0x67effeffffffffffffffc3fc2ffcfffffe0000c000007800000000010380000000007,
  0xe7efffffffffffffffffd7fd7ffdfffffe0000c000006800000000010f8000000003f,
  0x25e7b67fffffffffffffc3fc2ffcfffffe0003c000027800000000070f8000000003f,
  0x1e7b26fffffffffffffc1dc6ffcfffffe0003c000037800000000076f8000000007f,
  0x1e7b6ffffffffffffffc3fd7ffffffffe0003c00002780000000007ff800000003ff,
  0x500065e3b000ffffffffffffc00424bc7ffffe007fc003f3f8000000101fff8000000003f,
  0x1a10000ffffffffffffc00424bcfffffe007fc003fbf800000050bfff800000000ff,
  0x1e3b221ffffffffffffc05425fcfffffe003fc000a3f8000000101fff800000000ff,
  0x200000ffffffffffffc05425fcfffffe007fc000b3f8000000101fff800000001ff,
  0xffffffffffffc01425fdfffffe007fc001b3f800000010bfff800000007ff,
  0xffffffffffffc00467fffffffe007fc003fff8000000f1ffff8000001ffff,
  0x1a3b227ffffffffffffc1dc6ffdfffffe001bc00003f8000000001fff800000003ff,
  0x23b67fffffffffffffc3fd7ffffffffe0003c00003f800000000bfff80000012fff,
  0x200023ffffffffffffc0546ffdfffffe001fc00083f800000010bfff800000007ff,
  0x1ffffffffffffc0546ffffffffe001fc000a3f800000010bfff80000003fff,
  0x227ffffffffffffc0dc7ffffffffe0003c00003f800000010bfff80000017fff,
  0x122fffffffffffffc3fdfffffffffe0003c00003f800000010ffff80000017fff,
  0x27ffffffffffffc0ddfffffffffe001fc000bff8000000f7ffff800001fffff,
  0x7fffffffffff00000000000c3fffffffffffe1f0003f080007ffffff0000007fffffb0100,
  0x7fffffffffff00004000000c3ffffffffffffdf0003e000007fffb7d0000007fffff30000,
  0x7fffffffffff0001c000000c3ffffffffffffff0003e040007ffffff0200007ffffff0104,
  0x7fffffffffff0003c000000ffffffffffffffff0003e040007ffffff0200007ffffff210d,
  0x7fffffffffff0009c4206fffffffffffffffffc00038000007ffc0480000007ffee730000,
  0x7fffffffffff0007c00047ffffffffffffffff800038000007ffd06c0000007ffff7b0105,
  0x7fffffffffff0027c0007fffffffffffffffff000038000007fff87d0000007ffffff235d,
  0x7fffffffffff595fffffffffffffffffffffff00003000000408000000000074402000000,
  0x7fffffffffff197ffffffffffffffffffffffe0000080000040880000000007dc4232010f,
  0x7fffffffffff08ffccfffffffffffffffffffe0000080000040ec0000000007ffce73035f,
  0x7fffffffffff007fc01afffffffffffffffffe0000080000048fc0080000007ffef7f030d,
  0x1fffdfffffff00ffc4fffffffffffffffffffe00000000000008c0000000007fdce7f235f,
  0x3fffffffffff007fc01afffffffffffffffffe000000000004cfc00c0000007ffffff235f,
  0x1fff9fffffff00ffc47ffffffffffffffffffe0000000000000cc0080000007ffef7f235f,
  0xbff8fffffff00ffc4fffffffffffffffffffe00000000000008c0000000007ffcf7f6fff,
  0x12bffffffffffffffffffffffffffffffffffe0000400000600000000001018000000011f,
  0x12ffdffffffffffffffffffffffffffffffffe00000000000800000000010fd04021303ff,
  0x11ff8fffffff1ffffffffffffffffffffffffe000000000000000000000009f4c423323ff,
  0x1ff82ffffff1ffffffffffffffffffffffffe00000000000000000000001bf4cc67f6fff,
  0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000203ffddce7fffff,
  0xff801efffffffffffffffffffffffffffffe0000000000000000000021fffccc67fffff,
  0xff801c7ffffffffffffffffffffffffffffe0000000000080000000063fff4c467fffff,
  0x1780107ffffffffffffffffffffffffffffe0000c000007800000000bfff8000037ffff,
  0xff80007ffffffffffffffffffffffffffffe0000c000007800000013fffff4c46ffffff,
  0x80000810ffffffffffffde3ffffffffffe0003c0003bf8000000f7ffff80002ffffff,
  0x480000010fffffffffffffe7ffffffffffe0003c00007f8000001ffffff80402ffffff,
  0xc8000001ffffffffffffffffffffffffffe0003c00007f8000001ffffff90407ffffff,
  0x7fffffffffff0001c000000cfffffffffffffff0003e040007ffffff0a00007ffffffe34d,
  0x7fffffffffff0007c00000ffffffffffffffffc0003e000007ffffff0200007ffffffe35d,
  0x7fffffffffff0027c0007fffffffffffffffff000038000007fff97f0000007ffffff235d,
  0x7fffffffffff0027c0007fffffffffffffffff000038000007fff97f0200007ffffffe35d,
  0x3fffffffffff007fc01afffffffffffffffffe000000000004cfc04c0000007ffffff235f,
  0x3fffffffffff007fc01afffffffffffffffffe000000000004dfc04d0000007ffffffe35f,
  0x3fffffffffff007fc01afffffffffffffffffe000000000004dfc06d0000007ffffffefdf,
  0x1fff9fffffff00ffc4fffffffffffffffffffe0000000000000fc00c0000007ffffffffff,
  0xfff9fffffff00ffc4fffffffffffffffffffe0000000000000ec00c0000007ffffffffff,
  0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000201bfddcfffffff,
  0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000601ffffefffffff,
  0x1ff827fffff07ffdffffffffffffffffffffe00000000000000000000603ffffffffffff,
  0xff800effff3ffffffffffffffffffffffffe00000000000000000002ebfff5dcfffffff,
  0xff800effff3ffffffffffffffffffffffffe00000000000000000002ebfff5dcfffffff,
  0x4f80007ffffffffffffffffffffffffffffe00004000007800000037ffff94cc7ffffff,
  0x4f80007ffffffffffffffffffffffffffffe00004000007800000137ffff94ccfffffff,
  0xf800009fffffffffffffffffffffffffffe0000c00000f8000001ffffff94ccfffffff,
  0xc8000001ffffffffffffffffffffffffffe0000c00001f8000001ffffff94ccfffffff,
  0x480000010fffffffffffffffffffffffffe0003c00007f8000003ffffff90cdfffffff,
  0x7fffffffffff8080000000003fffffe2000001ffffffffffe7ffffffffffc07ffffffc000,
  0x7fffffffffffc0c004c000003ffffe00000001fffffffffff7ffffffffffc07fffffe8000,
  0x7fffffffffff8100030000003fffffc0000001fffffffffff7ffffffffdd007fffffe0000,
  0x7ffffffffffff7800f4000003fffbc00000001fffffffffff7ffffffffdf007fffffc0000,
  0x7fffffffffffff003b4000003fffbf90000001ffffffffffffffffffff14007fffff80000,
  0x7fffffffffffffc03ff000003fffb000000001fffffffffffffffffffffff77fffffe8000,
  0x7fffffffffffffe03ffd00003fffa000000001ffffffffffffffffffffffff7fffffc8000,
  0x7fffffffffffffc03ffd00003fff2400000001fffffffffffffffffffe1d007ffffe00000,
  0x7ffffffffffff9003bc100003fff3db8000001ffffffffffffffffffc800007ffff400000,
  0x7fffffffffffff003fdf90003ffc2490000001ffffffffffffffffffc000007fffa000000,
  0x7ffffffffffffff83fff80003fff0000000001ffffffffffffffffffffffffffffffcc000,
  0x7ffffffffffffff83fffc0003ff80000000001fffffffffffffffffffffffffffffecd000,
  0x7ffffffffffffff83ffff0003be00000000001fffffffffffffffffffffffffffffccd400,
  0x7ffffffffffffffc3ffff0003bc00000000001fffffffffffffffffffffffffffffccd4a2,
  0x7fffffffffffffe03ffff00033f40000000001fffffffffffffffffffd1f017ffb0000000,
  0x7ffffffffffffffc3ffffc003a400000000001fffffffffffffffffffffffffffffccd4a2,
  0x7ffffffffffffffebfffff0030000000000001fffffffffffffffffffffffffffffccdca2,
  0x7ffffffffffffff83ffff71000c00000000001fffffffffffffffffffd9fe7ff200000000,
  0x7ffffffffffffffebffffff000000000000001ffffffffffffffffffffffffffffdccdcf2,
  0x7fffffffffe1ffffbffffff000000000000001ffffffffffffffffffffffffffffd8cdef3,
  0x7fffffffffffffc03fffb10033fc2000000001fffffffffffffffffed015007fe00000000,
  0x7fffffffffffff403ffff31033fc2000000001fffffffffffffffec000000078000000000,
  0x7ffbfffffffffff83fffff7101d00000000001ffffffffffffffbfe0d01f0360000000000,
  0x7ffb7fffffffffc03ffff73103d40000000001fffffffffffffc240000010000000000000,
  0x7ff17fffffffffd83fffff7340d00000000003ffffffffffffa8200000050000000000000,
  0x7fff7fffffe0fffffffffffb00000000000001ffffffffffffffffffffffffffbb98cfefb,
  0x7ffb7ffffe00ffffffffffff80000000000201ffffffffffffffffffffffffeb3318cffff,
  0x7ff87ffff800ffffffffffffc0000000000621ffffffffffffffffffffffffea2318cffff,
  0x7ff87ffffe00ffffffffffffc0000000000203ffffffffffffffffffffffffc000004defb,
  0x7ff07ffffe20ffffffffffffc000000000000bffffffffffffff3ff2ffffff800000004b3,
  0x7ff87fffe000ffffffffffffc000000000062bffffffffffffffffffffffffea2318cffff,
  0x7ff07fffe000ffffffffffffc000000000022bffffffffffffff3ff7ffffff800000cfeff,
  0x7fc07ffff000ffffffffffffc000000000002ffffffffffffff83f92ffffff800000054fb,
  0x7ff07fffc000ffffffffffffc000000000073fffffffffffffffffffffffff80231cdffff,
  0x7f807fffa000ffffffffffffc000000000023ffffffffffffff03f82ffffff8000000defb,
  0x7f807fffa000ffffffffffffc000000000027fffffffffffff202480fdffff800000004b3,
  0x7ff07fff8000ffffffffffffc00000006007ffffffffffffffffffffffffff80031cfffff,
  0x7ff07ffffee1fffeffffffffc000000000000ffffffffffffff83480f09fef80000000002,
  0x7fb07ffffee7fffcbfffffffc04000000000fffffffffffffe000000501f4780000000000,
  0x7f807fffb200ffffffffffffc0000000000bfffffffffffffe202480f5ffff800000004fb,
  0x7e807ffff620ffffffffffffc0000000000bfffffffffffff8000000f09fff80000000023,
  0x7fc07fff0000ffffffffffffc0000001608fffffffffffffffffffffffffff80011dfffff,
  0x7f807fff0000ffffffffffffc0000000601fffffffffffffff303f83ffffff800000dffff,
  0x7f807fe00000ffffffffffffc0000003e09ffffffffffffffff73fffffffff80011dfffff,
  0x7e0075a00000ffffffffffffc000000060bffffffffffffffa202f83ffffff800008dffff,
  0x410000000000ffffffffffffc0008003e5fffffffff7fffffff33fffffffff80039ffffff,
  0x400000000000ffffffffffffc0000003e4ffffffffe7ffffff303fb7ffffff80001dfffff,
  0x400000000000ffffffffffffc0000001e0ffffffffe7fffffa303f93ffffff80000cfffff,
  0x7e0075000000ffffffffffffc000000161fffffffffffffffa202f93ffffff800008fffff,
  0x7e007fef8000ffffffffffffc0000000001ffffffffffffff8000480ffffff8000000dfff,
  0x7e007fefa000ffffffffffffc0000000017ffffffffffffff8000000f1bfff800000004ff,
  0x720075e00000ffffffffffffc000000063fffffffffffffff8000482ffffff8000004ffff,
  0x700075e10000ffffffffffffc000000063fffffffff7fffff8000080f7ffff80000005fff,
  0x7fffffffffff0080000000003ffffff2000001ffffffffffc7ffffffffff807ffffffe000,
  0x7fffffffffff8000000000003ffffff8000001ffffffffffc7ffffffffdd007fffffe0000,
  0x7fffffffffff0000000000003fffffff800001ffffbfffffc7ffffffffff807ffffffe000,
  0x7fffffffffff0000000000003ffffffe000001ffffbfffffc7ffffffffdc007fffffe0000,
  0x7ffffffffffffc00200000003ffffff8000001ffffffffffffffffffff10007fffff80000,
  0x7ffffffffffff800200000003ffffffc000001fffffffffffffffffffe10007fffff80000,
  0x7fffffffffff0000000000003fffffffdc0001ffffbfffff87ffffffffff807fffffffb00,
  0x7fffffffffff0000000000003fffffff980001ffffbfffff87ffffffffd0007ffffff8000,
  0x7fffffffffff0000000000003ffffffe980001ffffbfffff87fffffffe00007fffffe0000,
  0x7fffffffffff0000000000003ffffffc180001ffffbfffff87ffffffca00007fffff80000,
  0x7fffffffffff0000000000003ffffffffe0001ffff3fffff87fffffffffc807ffffffff00,
  0x7fffffffffff0000000000003fffffffde0001ffff3fffff87ffffffff50007ffffffa100,
  0x7fffffffffff0000000000003fffffff9f0001ffff3fffff87ffffffee00007ffffff0000,
  0x7fffffffffff0000000000003ffffffe9b0001ffff3ffffe87ffffff8a00007fffffa0000,
  0x7fffffffffff0000000000003fffffffffe401ffff3ffffe07fffffffffc907ffffffffcc,
  0x7fffffffffff0000000000003fffffffffe001ffff3ffffe87ffffffffc0007ffffffe100,
  0x7fffffffffff0000000000003fffffffdff001ffff3fffff87ffffffef00007ffffff0100,
  0x7fffffffffff0000000000003ffffffffffc01fffc3ffffc07fffffffff8907ffffffffcc,
  0x7fffffffffff0000000000003fffffffffff81ffe03fff5c07fffffffff8987fffffffffd,
  0x7fffffffffff0000000000003ffffffffffc01fffc3ffffc07fffffffff0007ffffffffcc,
  0x7fffffffffff0000000000003ffffffffffd81ffe03fff5c07fffffffff8907ffffffffdc,
  0x7fffffffffff0000000000003ffffffffffd81fffc3ffffc07ffffffffe0007ffffffffcc,
  0x7fffffffffff0000000000003ffffffffffdc1fffc3ffffc07ffffffef40007ffffffeb04,
  0x7fffffffffff0000000000003ffffffffff9c1ffe03fff5c87ffffff8e00007ffffffa100,
  0x7fffffffffff0000000000003ffffffffffff5ffe03fff5c07fffffffffaf87ffffffffff,
  0x7fffffffffff0000000000003fffffffffffc5ffe03ffe5c07ffffffffe0907fffffffffd,
  0x7fffffffffff0001000000003ffffffffffff9ff803ffc0c07ffffffffe8987ffffffffff,
  0x7fffffffffff0000000000003ffffffffffff9ff803ffc0c07ffffffffe0907ffffffffff,
  0x7fffffffffff0000000000003ffffffffffdd5ffe03fff5c87ffffffefe0007ffffffff4c,
  0x7fffffffffff0000000000003ffffffffffff1ff803ffc1c07ffffffffe0107ffffffffdd,
  0x7fffffffffff0000000000003fffffffffffe1ff803ffc0c07ffffffaf60007ffffffff4d,
  0x7fffffffffff00004000000c3fffffffffffe1fc003fbc0c07ffffffefe0107ffffffffdd,
  0x7ffffffffffff800200000003fff7ffc000001fffffffffff7ffffffc800007ffffe00000,
  0x7fffffffffffc000000000003ffffffc1a0001ffffffffffe7ffffff8800007fffff00000,
  0x7ffffffffffff000010000003fff3ffc100001ffffffffffe7ffffff8000007fffe000000,
  0x7fffffffffff8000000000003fff7ffc1a0001ffffbfffff47ffffff0000007fffe000000,
  0x7fffffffffff0000000000003ffffffc1b4001ffffbfffff07ffffff0000007ffff000000,
  0x7fffffffffff0000000000003ffffffe9f7801fffc3ffffc87ffffff8a00007fffffa0000,
  0x7fffffffffff0000000000003ffffffe9f7801fffc3ffffc07ffffff8000007fffff00000,
  0x7fffffffffff0000000000003ffffffc9ff881ffff3ffffa07ffffff0000007ffff700000,
  0x7fffffffffff0000000000003ffffffffff9c5fffc3ffffc07ffffff8a00007ffffff0100,
  0x7fffffffffff0000000000007fffffffbff9d7ffe03fff5007ffffff0000007fffffb0000,
  0x7fffffffffff0000000000003ffffffffffff9ff803ffc0c07ffffff8e40007ffffffe30c,
  0x7fffffffffff0000000000003ffffffffffdf1ff803ffc0007ffffff8a00007ffffffa104,
  0x7fffffffffff0000000000043ffffffffffdf1ff803ffc0007ffffff0a00007ffffff2100,
  0x7fffffffffff00004000000c3fffffffffffe1fd803ffc1c07ffffff8f60007ffffffff4d,
  0x7fffffffffff00014000000c3ffffffffffff1fc003fbc0c07ffffffafe0107ffffffffff,
  0x7fffffffffff00014000000c3ffffffffffff1fc003f8c0007ffffff8e40007ffffffeb4d,
  0x7fffffffffff0001c000000c3ffffffffffff5f0003f8c0407ffffff8f60107ffffffffff,
  0x7fffffffffff0003c000000cbffffffffffffff0003f8c0007ffffff8f60107ffffffffff,
  0x10000000000ffffffffffffc000c003fffffeffffe7fffffff13fffffffff8003dffffff,
  0xffffffffffffc0008003effffeffffe7ffffff703ff7ffffff80019ffffff,
  0xffffffffffffc0008003effffeffffe7ffffff303fb7ffffff80001dfffff,
  0xffffffffffffc0000003effffeffffe7fffffa203f93ffffff80001dfffff,
  0x780060000000ffffffffffffc0000003effffffffffffffff8202f93ffffff80000cfffff,
  0xffffffffffffc002c047fffffe7fffc7ffffff713fffffffff803bfffffff,
  0xffffffffffffc000c007fffffe7fffc7fffff8203fb7ffffff80019ffffff,
  0xffffffffffffc000c007fffffe7fffc7fffff8002783ffffff80001dfffff,
  0xffffffffffffc0000007fffffe7fffc7fffff8000483ffffff80000cfffff,
  0xffffffffffffc003c06ffffffe3fffc7fffffb313fffffffff803ffffffff,
  0xffffffffffffc002c06ffffffe3fffc7fffff8202f97ffffff8001fffffff,
  0xffffffffffffc000c07ffffffe7fffcffffff8000783ffffff80001ffffff,
  0xffffffffffffc003c27ffffffe3fffc7fffffa317fffffffff803ffffffff,
  0xffffffffffffc803dbfffffffe3fffc7fffff8317fffffffff83fffffffff,
  0xffffffffffffc002c7fffffffe3fffc7fffff8000793ffffff80003ffffff,
  0xffffffffffffcc03fffffffffe0fffc0fffff8317fffffffff83fffffffff,
  0xffffffffffffec0ffffffffffe03ffc07ffff831ffffffffff9ffffffffff,
  0xffffffffffffcc0ffffffffffe0fffc0fffff8317fffffffff87fffffffff,
  0xffffffffffffcc0ffffffffffe0fffc1fffff8003fffffffff83fffffffff,
  0xffffffffffffcc0ffffffffffe0fffc1fffff8000797ffffff805ffffffff,
  0xffffffffffffc00ffffffffffe03ffc3fffff8000083ffffff8001fffffff,
  0xfffffffffffffc3ffffffffffe03ffc07ffff873ffffffffffbffffffffff,
  0xfffffffffffffc1ffffffffffe03ffc07ffff8017fffffffff9ffffffffff,
  0xfffffffffffffc3ffffffffffe007fc03ffff811ffffffffffbffffffffff,
  0x400000000fffffffffffffe3ffffffffffe007fc01ffff811ffffffffffbffffffffff,
  0xffffffffffffcc1ffffffffffe03ffc07ffff80007bfffffff80fffffffff,
  0xfffffffffffffe3ffffffffffe007fc01ffff8004fffffffff97fffffffff,
  0xffffffffffffcc1ffffffffffe007fc01ffff8000097ffffff804ffffffff,
  0xfffffffffffffe3ffffffffffe007fc00dfff800019fffffff90fffffffff,
  0x480000010fffffffffffffe3ffffffffffe001fc004bff8004fffffffffbffffffffff,
  0x80000010fffffffffffffe3ffffffffffe001fc00cfff80047bfffffff97fffffffff,
  0x700060000000ffffffffffffc0000000fffffffffffffffff8000482ffffff800000dffff,
  0x400000000000ffffffffffffc000000ffffffe7fffc7fffff8000082ffffff800000fffff,
  0x400000000000ffffffffffffc000000dfffffe7fffc7fffff8000080ffffff8000005ffff,
  0x700021000000ffffffffffffc00000047ffffffffff7fffff8000080f7ffff8000000ffff,
  0x400000000000ffffffffffffc00000bdfffffeffffe5fffff8000000f7ffff8000004ffff,
  0xffffffffffffc000e5fffffffe0fffc7fffff8000083ffffff80000dfffff,
  0xffffffffffffc000e5fffffffe0fffc5fffff8000080ffffff800000fffff,
  0xffffffffffffc00467fffffffe3fffc5fbfff8000000f7ffff8000007ffff,
  0xffffffffffffc01ffffffffffe0fffc5fffff8000083ffffff80003ffffff,
  0x1ffffffffffffc05dfffffffffe03ffc073fff8000000ffffff800007fffff,
  0xffffffffffffde3ffffffffffe007fc00ffff8000087ffffff804ffffffff,
  0xffffffffffffce3ffffffffffe007fc001fff8000083ffffff8040fffffff,
  0x10ffffffffffffce3ffffffffffe007fc003fff8000003ffffff80007ffffff,
  0x480000010fffffffffffffe3ffffffffffe003fc01dfff80041bfffffffbffffffffff,
  0x480000010fffffffffffffe3ffffffffffe001fc000bff8000087ffffff90dffffffff,
  0xf80000010fffffffffffffffffffffffffe0003c0003ff800409ffffffffffffffffff]

-- 每个编号占九位。分支顺序仅影响验证量。
private def unpack : ℕ → ℕ → List ℕ
  | 0, _ => []
  | k+1, x => (x % 512) :: unpack k (x >>> 9)

private def witness : Proof :=
  (.split 11
    (.color (unpack 36 0x8f46e35198c45e2d158a44e1f0d8441e0d0581c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b00ae2a)
    (.color (unpack 27 0x489188b4522510874321508834120500793c1dcec753a1cce47136974b859)
    (.color (unpack 22 0x1e6f278bc1dee17037dbcdd6e36db4d86bb59aad469b4198c8)
    (.color (unpack 21 0xbe5eaf176ba5cae16eb658abd5cac55aa550a7532813e9d)
    (.color (unpack 16 0x90c823f1d8e44a231087432170a84c10bc5b)
    .stop)))))
    (.split 12
    (.color (unpack 36 0x8d46631178b45629138140600ff7f3f5f8fb7d3e5f0f77b3d5e8c1602f97abc5dae972b85b95c5428)
    (.color (unpack 28 0x9148625114622d14894421d0c854220d04813c9e0ee763a9d0e6722f174b85b)
    (.color (unpack 20 0x79bc9e0ef70b81bede6eb71b6da6bb59aad469b4198c8)
    (.color (unpack 20 0x9047e3d1d8e46e210f87436190b854261107834160903)
    (.color (unpack 18 0x16cb157ab95aac55aa550a7532813e9d4e2693298)
    .stop)))))
    (.split 49
    (.color (unpack 44 0x8bc5a2b1489bfdf8fb7d3e1eef67abd182c05faf97abc5dae972b85bad96ab458ac054291409c4c251208c44211007c3c19)
    (.color (unpack 38 0x2431f8f4761e8c45a29128843a190a793c1dcec753a1cce45e2e970b65a2c960ae562a950a652289409447)
    (.color (unpack 28 0x91482391b8d466311288c421d0d8642e15098441e0d058240e0501803f9faf9)
    (.color (unpack 22 0x164af572b558ab552a550a7532813e9e4ea7134994c25d2692)
    (.color (unpack 1 0xda)
    .stop)))))
    (.split 58
    (.color (unpack 33 0x11689bf1f6fa7c3ddecf57a30580be5eaf176ba5cae16eb65a2c560af572b558ab552a550a7)
    (.color (unpack 30 0x245219047e3d1d89446210f87432168c45a29128843a190a843c9e0ee763a178ba57)
    (.color (unpack 29 0xf3793c5e0ef76385c0df6f375b8db6d361aed66ab51a6d16833598c96431588c2)
    (.color (unpack 25 0x11c8dc6a33188bc56290d8542611078341609038140600ff7f3f5f22a)
    (.color (unpack 16 0x61a99409f4ea7134994c25d26924823d1c8d)
    .stop)))))
    (.split 13
    (.color (unpack 38 0x23f1e8ec72371a8cc622f168ac52251087c3a1b0b8542611078341609038140600ff7f3f5f8fb7d3e4b657)
    (.color (unpack 30 0x1e6f278bc1deee76bb1c2e06fb79badc6db69b2d86bb59aad469b45a0cd6632188c2)
    (.color (unpack 25 0x8743215088341205007f3f1f4f87b3d1d0e672389c0da6c359a8ca62)
    (.color (unpack 22 0x226f87bbd9eaf4602f578bb5d2e570b75b2c55cac55aa14ea6)
    (.color (unpack 19 0x48a432088c31188b4522510793c1dcec752f174b859)
    .stop)))))
    (.split 50
    (.split 186
    (.color (unpack 17 0x1228e231168a44a210e863c9e0ec753a1ccbc5d)
    (.color (unpack 12 0x59970b65a2c960aa54289409447)
    (.color (unpack 9 0x9e4e26932984ba4d248e)
    (.color (unpack 2 0x1b48d)
    .stop))))
    (.color (unpack 40 0x8bc5a2b1489bf1f0f760b017ebe5eaf176b95c2dd6cb55a2cd64b1582bd5cad150a450271309046221007c3c19)
    (.color (unpack 39 0x4863f1e8ec721e8c45a29128843a18f2783b9d8ea7439978ba5c2d968b2582b958aa5429948a2502511c4a21)
    (.color (unpack 33 0x1229046e35198c44a231087436190b8542611078341609038140600ff7f3f5f6fa7cbd9eaf4)
    (.color (unpack 19 0x2b156aa54aa14ea65027d3c9d4e26932984ba4d248e)
    (.color (unpack 2 0x1b48d)
    .stop))))))
    (.split 14
    (.split 141
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a13044622d1489441e4f0773b1d4e8732f174b857)
    (.color (unpack 31 0x45a2b1489bf1f6fa7cbe1eef67abd182c05f2f578bb5d2e570b75b2c55eae56ab156a9)
    (.color (unpack 17 0x11b8d46631178441e0d0581c0a03007fbf9fa2a)
    (.color (unpack 16 0x79a1d0c854220d0481401fcfa7b3d1c8e26d)
    .stop))))
    (.split 194
    (.color (unpack 36 0x91486411f8f476391288c421f0e86c32170a84c1e0d058240d188b4522510793c1dcec752f174b857)
    (.color (unpack 32 0x8b45629137e3edf4f97c3ddecf57a30580be5eaf176ba5cae16eb658abd5cad562ad52a8)
    (.color (unpack 17 0x8743215088341205007f3e9ecf474399c8e26d)
    (.color (unpack 13 0x11b8d46631178440a03007fbf9fa2a)
    .stop))))
    (.split 196
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a13078341609034622d14793c1dcec752f174b857)
    (.color (unpack 27 0x44df0f77b3d5e8c1602f97abc5dae972b85bad962af572b558ab54aa14ea6)
    (.color (unpack 20 0x8dc6a33188bc5a2b148440a03007fbf9fafc7dbe9f22a)
    (.color (unpack 18 0x1128843a190a8441a0902803f9f4f674399c8e26d)
    .stop))))
    (.split 200
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a13078341609034622d14793c1dcec752f174b857)
    (.color (unpack 26 0x2371a8cc622f168ac5227088140600ff7f3f5f8fb7d3e5f0f77b3d5e82a)
    (.color (unpack 23 0x30580be5eaf176ba5cae16eb658abd5cad562ad52a853a99409f)
    (.color (unpack 18 0x1128843a190a8441a0902803f9f4f674399c8e26d)
    .stop))))
    (.split 157
    (.color (unpack 36 0x8f46e35198c45e2d158a44e1f0d8441e0d0581c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b00ae2a)
    (.color (unpack 25 0xf3793c5e0ef76385c0df6f375b8db6d361aed66ab51a6d168330f67a)
    (.color (unpack 22 0x245219047e3b1c89446210e8642e150982230f2783b978ba5c)
    (.color (unpack 21 0x8b45225108743215088341205007f3e9d8ea74399c8e26d)
    .stop))))
    (.split 156
    (.color (unpack 37 0x11b8d46631178b456291387c36110783416070280c01fefe7ebf1f6fa7cbe1eef67abd182c05eae8ae2a)
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368b40f67a)
    (.color (unpack 23 0x48a43208fc7a3b1c89446210e8642e150982230f2783b978ba5c)
    (.color (unpack 21 0x8b45225108743215088341205007f3e9d8ea74399c8e26d)
    .stop))))
    (.split 154
    (.color (unpack 39 0x46e35198c45e2d158a44e1f0d8441e0d0581c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017abc5dae8ae2a)
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368b40f67a)
    (.color (unpack 23 0x48a43208fc7a3b1c89446210e8642e150982230f2783b978ba5c)
    (.color (unpack 21 0x8b45225108743215088341205007f3e9d8ea74399c8e26d)
    .stop))))
    (.split 153
    (.color (unpack 40 0x8dc6a33188bc5a2b1489c3e1b0883c1a0b038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c1602f578bb5d2e4ae2a)
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368b40f67a)
    (.color (unpack 23 0x48a43208fc7a3b1c89446210e8642e150982230f2783b978ba5c)
    (.color (unpack 21 0x8b45225108743215088341205007f3e9d8ea74399c8e26d)
    .stop))))
    (.split 152
    (.color (unpack 35 0x46a33188bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017cbd5e2ed74b95c2dcae2a)
    (.color (unpack 27 0x489188b45225108743215088341205007f3c9e0ee763a9d0e672389b4ba5c)
    (.color (unpack 24 0x90c823f1e8ec72371288c421f0e86c32170a84c220f0682c12065e)
    (.color (unpack 23 0x3cde4f1783bdd8e17037dbcdd6e36db4d86bb59aad4699f4f67a)
    .stop))))
    (.split 151
    (.color (unpack 34 0x233188bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017cbd5e2ed74b95c2dd6c2a)
    (.color (unpack 27 0x489188b45225108743215088341205007f3c9e0ee763a9d0e672389b4ba5c)
    (.color (unpack 26 0x243208fc7a3b1c8dc6a25118843e1d0d8642e15098441e0d058240cbc57)
    (.color (unpack 23 0x3cde4f1783bdd8e17037dbcdd6e36db4d86bb59aad4699f4f67a)
    .stop))))
    (.color (unpack 41 0x11e8ec6e35198c45e2d158a44e210f87436170a84c220f0682c12070280c01fefe7ebf1f6fa7cbe1eef67abd0ae2a)
    (.color (unpack 25 0xf3793c5e0ef76385c0df6f375b8db6d361aed66ab51a6d168330f67a)
    (.color (unpack 23 0x30580be5eaf176ba5cae16eb658abd5cad562ad52a853a99409f)
    (.color (unpack 21 0x8b45225108743215088341205007f3e9d8ea74399c8e26d)
    (.color (unpack 15 0x48a43208fc72251186230f2783b978ba5c)
    .stop)))))))))))))))
    (.split 47
    (.color (unpack 43 0x4863f1e4622d14894421d0c854220cf2783b9d8ea74399c8e27037978ba5c2d968b2582b958aa5429948a250279389447)
    (.color (unpack 38 0x22f168ac5226ff7e3edf4f87bbd9eaf460b017ebe5eaf176ba5cae16eb65aad1622a148a04e26128904622)
    (.color (unpack 30 0x245208ec72371a8cc6225118843e1d0d8642e15098441e0d058240e0501803f9faf9)
    (.color (unpack 21 0xb2582bd5cad562ad54a95429d4ca04fa75389a4ca612e93)
    (.color (unpack 3 0x371b4d4)
    .stop)))))
    (.split 48
    (.color (unpack 39 0x4863f1e8ec421e8c45a29128843a190a84419e4f0773b1d4e873391c4bc5d2e16cb4592c15cac552a14ca451)
    (.color (unpack 36 0x8bc5a2b1489bfdf8fb7d3e1eef67abd182c05faf97abc5dae972b85bad96ab458ac054291409c4c22)
    (.color (unpack 27 0x48a411c8dc6a3318894461d0d8642e15098441e0d058240e0501803f9faf9)
    (.color (unpack 20 0x57ab95aac55aa952a853a99409f4ea7134994c25d2692)
    (.color (unpack 13 0xf3793c1c2df6eb71b6da6b351a6d0)
    .stop)))))
    (.split 51
    (.color (unpack 38 0x22f168ac5226fc7c3ddecf560b017ebe5eaf176ba5cae16eb65aad164b1582bd5cad150a45027130904622)
    (.color (unpack 37 0x1218fc7a3b1c8843e1a8c45a29128843a18f2783b9d8ea7439978ba5c2d968b2582b958aa5429948a225)
    (.color (unpack 29 0x1229046e35198c44a230e8642e15098441e0d058240e0501803fdfcfd7dbe9f2f4)
    (.color (unpack 19 0x2b156aa54aa14ea65027d3c9d4e26932984ba4d248e)
    (.color (unpack 13 0xdd6e36db4d66a34da0cc64311848d)
    .stop)))))
    (.split 57
    (.split 83
    (.color (unpack 22 0x1e6f2783bdc2e06fb79badc6db69aed66ab51a6d06632188c2)
    (.color (unpack 15 0x2d962ae55aa550a7532813e9d4e2693298)
    (.color (unpack 5 0x9749a491c8d)
    (.color (unpack 4 0x8642e1304)
    .stop))))
    (.split 41
    (.color (unpack 19 0x3bdc0df6f375b8db6d35dacd56a34da0cc64311848d)
    (.color (unpack 15 0x2ad50a7532813e9d4e26932984ba4d248e)
    (.color (unpack 11 0x48a41118642e1287431d8e873)
    (.color (unpack 8 0x79bc9e0e142a110672)
    .stop))))
    (.color (unpack 39 0x48a43208fc7a3b1288c421f0e8642d188b4522510874321508833c9e0ee763a9d0e6722f174b85b2d164ae56)
    (.color (unpack 35 0x45a2b1489bf1f6fa7c3ddecf57a30580bf5f2f578bb5d2e570b75b2d162b057ab95aac55aa95228)
    (.color (unpack 23 0x472371a8cc622f0d8542611078341609038140600ff7f3f5f22a)
    (.color (unpack 22 0x1e6f2783bdc2e06fb79badc6db69aed66ab51a6d06632188c2)
    (.color (unpack 15 0x2a14ea65027d3a9c4d265309749a491c8d)
    .stop)))))))
    (.split 65
    (.color (unpack 36 0x91486411f8f476391b8cc6225118843e1d0d8642e15098441e0d058240d188b4522510793c1dcbc57)
    (.color (unpack 33 0x1137c3ddecf560b017ebe5eaf176ba5cae16eb65aad164b1582bd5cad562ad54a95429d4c22)
    (.color (unpack 29 0xf070b81bede6eb71b6da6c35dacd56a34da4d1683399acc6532590c56230d848d)
    (.color (unpack 19 0x31d8ca04fa793a9c4da6932984ba51269248a411e8e)
    (.color (unpack 19 0x46a2f168ac520501803fdfcfd7e3edf4f97a0a85228)
    .stop)))))
    (.split 59
    (.split 39
    (.color (unpack 23 0x3c1c2df6f375b8db6d35dacd56a34da2d06632590c56230d848d)
    (.color (unpack 17 0xab5429d4ca04fa793a9c4d265309749a49208e)
    (.color (unpack 8 0x91482230c85c2a1304)
    (.color (unpack 1 0x8f)
    .stop))))
    (.split 83
    (.color (unpack 23 0x3c1c2df6f375b8db6d35dacd56a34da2d06632590c56230d848d)
    (.color (unpack 16 0x5b2c55cab54aa14ea65027d3c9d4e2693298)
    (.color (unpack 6 0x12e93492411e8e)
    (.color (unpack 4 0x8642e1304)
    .stop))))
    (.split 41
    (.color (unpack 23 0x3c1c2df6f375b8db6d35dacd56a34da2d06632590c56230d848d)
    (.color (unpack 17 0xab5429d4ca04fa793a9c4d265309749a49208e)
    (.color (unpack 9 0x12290446190b84a1d0c76)
    (.color (unpack 1 0x8f)
    .stop))))
    (.color (unpack 36 0x91486411f8f476391288c421f0e86c32170a4622d14894421d0c793c1dcec752f174b85b2d164ae56)
    (.color (unpack 35 0x45a2b1489bf1f0f77b3d582c05faf97abc5dae972b85bad96ab4592c560af572b558ab550a04c22)
    (.color (unpack 23 0x3c1c2df6f375b8db6d35dacd56a34da2d06632590c56230d848d)
    (.color (unpack 23 0x46e35198c45e130883c1a0b0481c0a03007fbf9fafb7d3e5e82a)
    (.color (unpack 18 0x152a853a99409f4f275389a4ca612e93492411e8e)
    .stop))))))))
    (.split 16
    (.color (unpack 36 0x793c5e0ef773b5d8ea70b81bede6eb71b6da6cb61aed66ab51a6d268b419ccd6632590c461234c05f)
    (.color (unpack 31 0x48a43208fc7a3b1c8dc6a331889446210f87436190b854261107834160903811dcbc57)
    (.color (unpack 29 0x8c45a29128843a190a8441a0902793c1d8ea74399c8e270379b4d86a34174b859)
    (.color (unpack 27 0x456291380c01fefe7ebf1f6fa7cbe1eef67abd17abc5dae972b85bad962ae)
    (.color (unpack 16 0x79bad007f3f1f4f87b3d1acd2653218cc461)
    .stop)))))
    (.split 9
    (.split 90
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368331907a)
    (.color (unpack 12 0x5c2d962af572b156a95429d4ca0)
    (.color (unpack 8 0x401fcfc7d3e1ecd665)
    (.color (unpack 5 0x1097cbd5e8ba)
    .stop))))
    (.split 88
    (.color (unpack 23 0x3cde4f1783bdd8e17037dbcdd6e36db4d66a200fe7d3e1ecf465)
    (.color (unpack 16 0x8642e13058240e03007ebe5ecf57a2f176ba)
    (.color (unpack 13 0xb85bad962af572b156a95429d4ca0)
    (.color (unpack 7 0x361aed569b4198c8)
    .stop))))
    (.split 89
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368331907a)
    (.color (unpack 19 0x4260b0481c0600fe7ebe9f2f87bbd9eaf45eaf176ba)
    (.color (unpack 14 0x172b85bad962af572b156a95429d4ca0)
    (.color (unpack 4 0x3e9f0f665)
    .stop))))
    (.split 81
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368331907a)
    (.color (unpack 22 0x1f0f77b3d57abc5dae972b85bad962af572b156a95429d4ca0)
    (.color (unpack 16 0x8642e150983416090380c01fcfd7dbe9f2f4)
    (.color (unpack 4 0x3e9f0f665)
    .stop))))
    (.color (unpack 36 0x91486411f8f476391288c421f0e86c32170a84c1e0d058240d188b451e4f0773b1d4bc5d2e16cae56)
    (.color (unpack 28 0x44a210e8642a11068240a00fe7e3e9f0f674399c8e270379b4d86b351a4d065)
    (.color (unpack 25 0xf87bbd9eac1602f97abc5dae972b85bad962af572b156a95429d4ca0)
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b0d76b355a8d368331907a)
    (.color (unpack 24 0x8dc6a33188bc5a2b1489c220501803fdfcfd7e3edf4f97a0a85228)
    .stop)))))))))
    (.split 53
    (.split 186
    (.color (unpack 16 0x91471188b452251087431e4f0763a9d0bc5d)
    (.color (unpack 14 0x1665c2d968b2582a950a250279289247)
    (.color (unpack 12 0x51a79389b4d265309749a49208e)
    (.color (unpack 5 0xda64311848d)
    .stop))))
    (.color (unpack 41 0x1218fc7a3b1c87a31168a44a210e863c9e0ee763a9d0bc5d2e16cb4592c15cac552a14ca4512813c94492389c4a21)
    (.color (unpack 40 0x8bc5a2b1489bf1f0f760b017ebe5eaf176b95c2dd6cb55a2cd64b1582bd5cad150a450261208c44200f8783419)
    (.color (unpack 33 0x1229046e35198c44a231087436190b8542611078341609038140600ff7f3f5f6fa7cbd9eaf4)
    (.color (unpack 22 0x158ab552a550a75328d409f4f275389b4d265309749a49208e)
    (.color (unpack 5 0xda64311848d)
    .stop))))))
    (.split 55
    (.split 39
    (.color (unpack 19 0x2ad50a7532813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 8 0x91482230c85c2a1304)
    (.color (unpack 1 0x8f)
    .stop))))
    (.split 83
    (.color (unpack 17 0xb658ab956a95429d4ca35027d3c9d4e2693298)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 8 0x4da5d2893492411e8e)
    (.color (unpack 4 0x8642e1304)
    .stop))))
    (.split 41
    (.color (unpack 20 0x55aa14ea651a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 9 0x12290446190b84a1d0c76)
    (.color (unpack 1 0x8f)
    .stop))))
    (.split 37
    (.color (unpack 19 0x2ad50a7532813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 14 0x24520894461d0c85c2a130682c120701)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 1 0x8f)
    .stop))))
    (.split 82
    (.color (unpack 16 0x5b2c55cab54aa14ea65027d3c9d4e2693298)
    (.color (unpack 14 0x24520894461d0c85c2a13058240e0300)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 8 0x4da5d2893492411e8e)
    .stop))))
    (.split 84
    (.color (unpack 18 0x170b658ab958ab552a550a7532813e9e4ea713499)
    (.color (unpack 13 0x10c85c2a13058240e03007ebe5e8ba)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 10 0x1469b4c25d2893492411e8e)
    .stop))))
    (.split 88
    (.color (unpack 21 0xa95429d4ca35027d3c9d4e26d34994c25d2893492411e8e)
    (.color (unpack 16 0x8642e13058240e03007ebe5ecf57a2f176ba)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    (.color (unpack 11 0x2e16eb6592c55eae56ab156aa)
    .stop))))
    (.color (unpack 38 0x22d158a44df8f87bb0580bf5f2f578bb5cae16eb65aad166b258ac15eae56ab156aa1409848231107c3c19)
    (.color (unpack 37 0x12290c823f1e8ec7225118843e1d0d8642e148c45a29128843a18f2783b9d8ea5e2e970b65a2c95cac55)
    (.color (unpack 26 0x2371a8cc622f098441e0d058240e0501803fdfcfd7dbe9f2f67abd1742a)
    (.color (unpack 21 0xa95429d4ca35027d3c9d4e26d34994c25d2893492411e8e)
    (.color (unpack 13 0xdc6d359a8d36833190c56230d848d)
    .stop))))))))))))
    (.split 165
    (.color (unpack 41 0xf278bc1deee76bb1d4e873b85c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598ca64b218ac461234c05f)
    (.color (unpack 35 0x22d14894421d0c854220d0481401fcfc763a9d0e672389c0de6e369b0d66a349a0ce662e970b251)
    (.color (unpack 29 0x11a8cc62290883c1a0b0481c0a03007fbf9fafc7dbe9f2f87bbd9eaf45dae97057)
    (.color (unpack 24 0x91486411f8f476391b89446210f87436190b8542518793c1dcbc5b)
    (.color (unpack 13 0xf3759f4f87b3d194c863311846c34)
    .stop)))))
    (.split 164
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea70b81bede6eb71b6da6cb61aed66ab51a6d268b419ccd6632590c43d184c05f)
    (.color (unpack 34 0x1168a44a210e8642a110682409d8ea74399c8e270379b8da6c351a4d06733174b85a2c960a24e)
    (.color (unpack 32 0x91486411f8f476391b8d44a231087c3a1b0c85c2a130883c1a0b04461e4f0772f16cae56)
    (.color (unpack 27 0x46631178ac52070280c01fefe7ebf1f6fa7cbe1eef67abd17abc5dae970b6)
    (.color (unpack 12 0x401fcfc7d3e1ecd6653218cc434)
    .stop)))))
    (.split 64
    (.split 39
    (.color (unpack 24 0x6fb75b8db6d35dacd56a34da2d066b3194c96431d8cc56230d848d)
    (.color (unpack 20 0x55aa14ea650a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 8 0x91482230c85c2a1304)
    (.color (unpack 2 0x1228f)
    .stop))))
    (.split 41
    (.color (unpack 24 0x6fb75b8db6d35dacd56a34da2d066b3194c96431d8cc56230d848d)
    (.color (unpack 21 0xab5429d4ca350a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 7 0x48a41118642e1276)
    (.color (unpack 2 0x1228f)
    .stop))))
    (.split 37
    (.color (unpack 24 0x6fb75b8db6d35dacd56a34da2d066b3194c96431d8cc56230d848d)
    (.color (unpack 20 0x55aa14ea650a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 14 0x24520894461d0c85c2a130682c120701)
    (.color (unpack 2 0x1228f)
    .stop))))
    (.split 82
    (.color (unpack 24 0x6fb75b8db6d35dacd56a34da2d066b3194c96431d8cc56230d848d)
    (.color (unpack 16 0x5b2c55cab54aa14ea65027d3c9d4e2693298)
    (.color (unpack 14 0x24520894461d0c85c2a13058240e0300)
    (.color (unpack 10 0x1429b4ba51269248a411e8e)
    .stop))))
    (.color (unpack 38 0x22d158a44df8f87bb0580bf5f2f578bb5cae16eb65aad166b258ac15eae56ab156aa540a04c24118883c19)
    (.color (unpack 35 0x48a43208fc7a3b1c89446210f87436110783231168a44a20f2783b9d8bc5d2e16cb4572b154a853)
    (.color (unpack 26 0x2371a8cc622f0c85c2a13058240e0501803fdfcfd7dbe9f2f67abd1742a)
    (.color (unpack 24 0x6fb75b8db6d35dacd56a34da2d066b3194c96431d8cc56230d848d)
    (.color (unpack 22 0x152a75328d42a04fa793a9c4da6932984ba51269248a411e8e)
    .stop)))))))))
    (.split 8
    (.split 88
    (.color (unpack 30 0x1e6f278bc1deee76bb1c2e06fb79badc6db69b2d66a200fe7d3e1ecf46532188c25f)
    (.color (unpack 15 0x3e5ecf57a2f176ba5c2dd6cb1572ad50a7)
    (.color (unpack 11 0x3a9b0d76ab4da4d16833598c8)
    (.color (unpack 9 0x10c85c260b0481c0600fd)
    .stop))))
    (.split 89
    (.color (unpack 33 0xf3793c5e0ef773b5d8ea70b81bede6eb71b6da6cb61aed66ab51a67d3e1ecf46532188c25f)
    (.color (unpack 19 0x4260b0481c0600fe7ebe9f2f87bbd9eaf45eaf176ba)
    (.color (unpack 9 0xb95c2dd6cb1572ad50a7)
    (.color (unpack 6 0x1a4d16833598c8)
    .stop))))
    (.split 81
    (.color (unpack 32 0x79bc9e2f077bb9daec75385c0df6f375b8db6d365b0d76b355a8d33e9f0f67a32988c25f)
    (.color (unpack 21 0xfb7d3e5f0f77b3d5e8bd5e2ed74b95c2dd6cb1572ad50a7)
    (.color (unpack 12 0x8642e150983416090380c01fcfd)
    (.color (unpack 6 0x1a4d16833598c8)
    .stop))))
    (.color (unpack 36 0x91486411f8f476391288c421f0e86c32170a84c1e0d058240d188b451e4f0773b1d4bc5d2e16cae56)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d4e17037dbcdd6e36db4d96c35dacd56a34da4d16833598c83d188c25f)
    (.color (unpack 31 0x225108743215088341205007f3f1f4f87b3a1cce471381bcdc6d361acd4693419cca64)
    (.color (unpack 28 0x8b44df8fb7d3e5f0f77b3d5e8c1602f97abc5dae972b85bad962ae55aa14e28)
    (.color (unpack 18 0x2371a8cc622f158a4220501803fdfcfd2d1545429)
    .stop))))))))
    (.split 54
    (.split 283
    (.color (unpack 24 0x5c2dd6cb55a2cd64b1582bd5cad562ad54a95429d4ca04fa783215)
    (.color (unpack 17 0xd0663218ac461b0930974a24d24914823d1c8d)
    (.color (unpack 7 0x28d429d4e26d3499)
    (.color (unpack 1 0x76)
    .stop))))
    (.split 264
    (.color (unpack 27 0x2dd6cb55a2cd64b1582bd5cad562ad54a95429d4ca35027d3c9d4e2693215)
    (.color (unpack 17 0xd0663218ac461b0930974a24d24914823d1c8d)
    (.color (unpack 4 0x3a86c3419)
    (.color (unpack 2 0x1429b)
    .stop))))
    (.color (unpack 38 0x245219047e3d1d8e44a231087c3a1b0c85c2a13078341609034622d1489441e4f0773b1d4bc5d2e16cae56)
    (.color (unpack 36 0x8bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017abc5dae972b85bad9622a148a04e26)
    (.color (unpack 30 0x235198c2fcb4592c154a85329144a04f251248e46128904622108803e1e0e86c3419)
    (.color (unpack 27 0x2f96ab459ac960af572b558ab552a550a75328d42a04fa793a9c4da693215)
    (.color (unpack 17 0xd0663218ac461b0930974a24d24914823d1c8d)
    .stop)))))))
    (.split 56
    (.split 39
    (.color (unpack 20 0x55aa14ea650a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 8 0x91482230c85c2a1304)
    (.color (unpack 1 0x91)
    .stop))))
    (.split 41
    (.color (unpack 21 0xab5429d4ca350a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 7 0x48a41118642e1276)
    (.color (unpack 1 0x91)
    .stop))))
    (.split 83
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 17 0xb658ab956a95429d4ca35027d3c9d4e2693298)
    (.color (unpack 9 0xa14da5d289349245208e)
    (.color (unpack 4 0x8642e1304)
    .stop))))
    (.split 37
    (.color (unpack 20 0x55aa14ea650a813e9e4ea71369a4ca612e9449a49208e)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 14 0x24520894461d0c85c2a130682c120701)
    (.color (unpack 1 0x91)
    .stop))))
    (.split 82
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 16 0x5b2c55cab54aa14ea65027d3c9d4e2693298)
    (.color (unpack 14 0x24520894461d0c85c2a13058240e0300)
    (.color (unpack 9 0xa14da5d289349245208e)
    .stop))))
    (.split 33
    (.color (unpack 19 0x48a411288c421d0d8642e150983416090380c01faf9)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 18 0x15cab5429d4ca15027d3c9d4e26d34994c25d2692)
    (.color (unpack 4 0x4a245208e)
    .stop))))
    (.split 84
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 18 0x170b658ab958ab552a550a7532813e9e4ea713499)
    (.color (unpack 13 0x10c85c2a13058240e03007ebe5e8ba)
    (.color (unpack 11 0x28d429b4c25d289349245208e)
    .stop))))
    (.split 74
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 18 0x170b658ab958ab552a550a7532813e9e4ea713499)
    (.color (unpack 17 0x11187432170a84c1a0b0481c0600fd7cbd5e8ba)
    (.color (unpack 11 0x28d429b4c25d289349245208e)
    .stop))))
    (.split 71
    (.color (unpack 20 0x9148225118843a1b0c85c2a130682c120701803f5f2f4)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 14 0x1429e4e26d34994c25d289349245208e)
    (.color (unpack 13 0xba5c2d962ae55aa550a7532813e9d)
    .stop))))
    (.split 88
    (.color (unpack 22 0x170b75b2c962af572b558ab552a550a7532813e9e4ea713499)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    (.color (unpack 16 0x8642e13058240e03007ebe5ecf57a2f176ba)
    (.color (unpack 11 0x28d429b4c25d289349245208e)
    .stop))))
    (.color (unpack 41 0x1168ac5226fc7c3dd82c05faf97abc5dae570b75b2d568b3592c560af572b558ab540a04c2411888401f0f0683215)
    (.color (unpack 37 0x12290c823f1e8ec7225118843e1d0d8642e150783231168a44a20f2783b9d8ea5e2e970b65a2c95cac55)
    (.color (unpack 24 0x8dc6a33188bc2611058240e0501803fdfcfd7dbe9f2f67abd1742a)
    (.color (unpack 22 0x154a953a9946a15027d3c9d4e26d34994c25d289349245208e)
    (.color (unpack 18 0x1b4d66ab51a6d066b3192c863b198ac461b091e8d)
    .stop)))))))))))))))
    (.split 179
    (.color (unpack 37 0x1219047e3d1d8dc66311288c421f0e86c32170a84c220f0682c12070280c01fefe7ebedf4f97b3d5e8ba)
    (.color (unpack 35 0x3cde4f1783bddced763add4e970b81bede6eb71b6da6cb61aed66a1ecf46431184c05f1a0b85a2c)
    (.color (unpack 31 0x3a1cee671b55a6d268b419ece66b3196ca64b218ec662b1186c249a49229047a391a2b)
    (.color (unpack 24 0x42a11068240a00fe7e3e9f0e471381b4d86b351a4d06733194c642)
    (.color (unpack 20 0x91471188b452251087431e4f0773b1d4e873379b8bc5d)
    .stop)))))
    (.split 162
    (.color (unpack 39 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609034622d14793c1dcbc5d2e16cae56)
    (.color (unpack 35 0x45e2d158a44e0501803fdfcfd7e3edf4f97c3ddecf57a30580bd5e2ed74b95c2dd6cb1150a45027)
    (.color (unpack 35 0x3cde4f1783bddced763a9c2e06fb79badc6db69b2d86bb59aad469b49a2d066b31907a31184c05f)
    (.color (unpack 33 0x894421d0c854220d0481401fcfc7d3e1ece873391c4e06f371b4d86b351a4d06733194c863)
    (.color (unpack 16 0x3b1d4b4592c154a85329144a04f27134964a)
    .stop)))))
    (.split 176
    (.color (unpack 40 0x74ba1cee672b91c6e26bb55a6d268b419ece66b3196ca64b218ec662b1186c24aa49229047a391a2b028100200)
    (.color (unpack 36 0x44a210e8642a11068240a00fe7e3b1d4e873391c4e06f371b4d86b351a4d06733164a24e2590c843f)
    (.color (unpack 36 0x79bc9e2f077bb9daec75ba9c2e06fb79badc6db69b2d86b350fa7c3d9e8ca6431184c05f1a0b85a2c)
    (.color (unpack 34 0x245219047e3d1d8e46e25118843e1d0d8642e15098441e0d058240e028c45a28f2783b978ba5c)
    (.color (unpack 5 0x631f0f01407)
    .stop)))))
    (.split 178
    (.color (unpack 42 0x1dae97439dcce571b89c0df6cb61aed66ab51a6d268b419ece66b3196ca64b218ec662b1186c247a391a2e168b05601)
    (.color (unpack 39 0x48a43208fc7a3b1b8d466311288c421f0e86c32170a84c220f0682c12070280c01fefe7ebedf4f97a230f057)
    (.color (unpack 36 0x44a210e8642a11068240a00fe7e3b1d4e873391c4e06f371b4d86b351a4d0673318ca2502712c8642)
    (.color (unpack 26 0x1e6f278bc1deee763add4e16f375b8db6d1f4f87b3d194c86230980be34)
    (.color (unpack 12 0x8e22d14793b978ba5c2d968b258)
    .stop)))))
    (.split 163
    (.color (unpack 45 0xf3793c5e0ef773b5d8eb753a5d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b3194c964310f4613017c5a2c)
    (.color (unpack 40 0x44a210e8642a1106763a9d0e672389c0de6e369b0d46733174b85b2d164b0552a144a04f27134984b251248642)
    (.color (unpack 35 0x46a33188bc5629138441e0d0581c0a03007fbf9fafc7dbe9f2f87bbd9eaf45e2ed74b82b94c5429)
    (.color (unpack 27 0x48a43208fc7a3b1c8dc4a231087c3a1b0c85c2a13044622d14793c1dcbc56)
    (.color (unpack 16 0x41205007f3f1f4f87b359a4d0653218cc434)
    .stop)))))
    (.split 173
    (.color (unpack 41 0xe97439dcce57238dc4d96c349a2cf6733596ca64b218ec662b1186c248a3d1c8d170b4582b0501c0c050200c0200)
    (.color (unpack 39 0x215088341204ea74399c8e270379b8da6c351a4d06733174b4592c144a04f27134984b2411486421f8f87a3c)
    (.color (unpack 38 0x245219047e3d1d8e46e351288c421f0e86c32170a84c220f0682c12070280c01188b451e4f0772f170b657)
    (.color (unpack 32 0x79bc9e2f077bb9daec75ba9c2e06fb79badc6db69aed66ab51a6d0661ecf46230980be34)
    (.color (unpack 14 0x1128843a19007f3f1f4f87635994c863)
    .stop)))))
    (.split 175
    (.color (unpack 43 0x3a5d0e773395c8e371365b0d268b3d9ccd65b2992c863b198ac461b092a914823d1c8d170b4582b0501c0c050200c0200)
    (.color (unpack 35 0x48a43208fc7a3b1c8dc4a231087c3a1b0c85c2a130883c1a0b0481c05188b451e4f0772f174b85b)
    (.color (unpack 32 0x79bc9e2f077bb9daec75ba9c2e06fb79badc6db69aed66ab51a6d0661ecf46230980be34)
    (.color (unpack 29 0x71381bcdc6d361a8d26833998b4592c144a04f27134984b2290c843f1f0f4780f)
    (.color (unpack 23 0x225108743215088341205007f3f1f4f8763a9d0e67235994c863)
    .stop)))))
    (.split 155
    (.color (unpack 40 0x44a210e8642a11068240a00fe7e3e9f0ec753a1cce471381bcdc6d361acd4693419ccc653218c9c4d2590c843f)
    (.color (unpack 37 0xf3793c5e0ef773b5d8eb753a5c2e06fb79badc6db69b2d86bb59aad469b49a2d03d9e8c4613017c682c)
    (.color (unpack 37 0x1198c45e2d158a44e070280c01fefe7ebf1f6fa7cbe1eef67abd182c05eaf176ba5cae16c2a148a04e26)
    (.color (unpack 36 0x91486411f8f476391b8d44a231087c3a1b0c85c2a130883c1a0b044622d14793c1dcbc5d2e16cae56)
    (.color (unpack 29 0x5a2c960aa5429948a2502793094492411c8c45220f878251208c44211007c3a1c)
    .stop)))))
    (.split 158
    (.color (unpack 44 0x79bc9e2f077bb9daec75ba9d2e873b85c0df6f375b8db6d365b0d76b355a8d369345a0ce66b31907a31184c05f170b4582b)
    (.color (unpack 42 0x23d1d8dc6a33188bc5a2b1489c3e1b0883c1a0b038140600ff7f3f5f8fb7d3e5f0f77b3d5e8bb5d15cac53150a45027)
    (.color (unpack 33 0x11c3b9d4de6e2f174b85b2d164b0552a148a250279389a4c259289248239188a44130944821)
    (.color (unpack 31 0x215088341205007f3f1f4f87b391c4e06d361acd4693419ccc653218c86421f8f87834)
    (.color (unpack 25 0x12290c823f1288c421d0c85c2a13044622d14894421d0c793c1d8e873)
    .stop)))))
    (.split 170
    (.split 130
    (.color (unpack 34 0x1d6ea74ba1cee672b91c6e26f365b0d268b3d9ccd6632d94c96431d8cc56230d1e07028100200)
    (.color (unpack 31 0x47e3d1d8e46e35198c4421f0e86c32170a84c220f0682c12070280c01fefe7ebe4ae56)
    (.color (unpack 10 0x1b6da6bb59aad469b41848d)
    (.color (unpack 2 0xaa0a)
    .stop))))
    (.split 129
    (.color (unpack 33 0xeb753a5d0e773395c8e371365b0d268b3d9ccd65b2992c863b198ac461a3c1407028100200)
    (.color (unpack 23 0x4823f1e8ec72371a8cc62210f87436110783409fefe2b958aa54)
    (.color (unpack 12 0x6f36db4d76b355a8d368331848d)
    (.color (unpack 11 0x432170a84c16090380c01faf9)
    .stop))))
    (.split 104
    (.color (unpack 36 0x91486411f8f476391b8d466311288c421f0e86c32170a8441e0d058240e0501803f9fa772f15cac55)
    (.color (unpack 36 0x75ba9d2e873b99cae471b89bcd96c35daad369345a0cf6733598cb6532590c76331588c3478100200)
    (.color (unpack 8 0x77b7db6da6b351848d)
    (.color (unpack 3 0x425fef9)
    .stop))))
    (.color (unpack 43 0x3b5d4e97439dcce57238dc4de6cb61aed569b49a2d067b399acc65b2992c863b198ac461b091e8d170b4582b028100200)
    (.color (unpack 41 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7ca3116793c16cae56)
    (.color (unpack 40 0x4522510874321508833b9d8ea74399c8e270379b8da6c35178ba5c2d164b0552a144a04f27134984b251249045)
    (.color (unpack 22 0x1d67f3f1f0d66933998ca6431980be43210fc7c3d1e0d01407)
    (.color (unpack 22 0x1e6f278bc1deee76385c0df6eb71b6da6b351007d3d9e8c461)
    .stop))))))))
    (.split 172
    (.color (unpack 42 0x1d4e97439dcce57238dc4d9693459ece66b2d94c96431d8cc56230d849548a3d1a2e168b0560a038180a04018080200)
    (.color (unpack 41 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e05014622d14793c1dcbc5d2e16cae56)
    (.color (unpack 32 0x381bcdc6733168b2582a950a250279389a4c259289248231148843210fc7c3d1e04c240f)
    (.color (unpack 32 0x79bc9e2f077bb9daec75b85c0df6f375b8db6d361aed66ab51a6d0661ecf46230980be34)
    (.color (unpack 29 0x894421d0c854220d0481401fcfc7d3e1d8ea74399c8e26d361acd46934194c863)
    .stop)))))
    (.split 169
    (.split 66
    (.color (unpack 35 0x486411f8f476391b8d466311789446210f87436150883c1a0b038140600ff7f3f518782f15ca62a)
    (.color (unpack 25 0xe26f361aed66ab4da4d1683399acc65b2992c863b198ac461b092a8d)
    (.color (unpack 9 0x1228642e130445a28f277)
    (.color (unpack 7 0x385bedd6e36db4d4)
    .stop))))
    (.split 99
    (.color (unpack 33 0x1218fc7a3b1c8dc6a33188bc3e1107813fd18782f174b85b2d164b0572b154a853291288e2a)
    (.color (unpack 24 0x73b91c6e26f365a4d167b399acc65b2992c863b198ac461b092a8d)
    (.color (unpack 23 0x48a411288c421d0d8642e150983416090380c01fcfd45a28f277)
    .stop)))
    (.split 105
    (.color (unpack 37 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e0501803f9fa772f16cae56)
    (.color (unpack 33 0xea74ba1cee672b91c6e26c35daad369345a0cf6733598cb6532590c76331588c3612551a00)
    (.color (unpack 7 0x45dfe552a14ca42a)
    (.color (unpack 3 0x11c2403)
    .stop))))
    (.split 10
    (.color (unpack 38 0x243208fc7a3b1c8dc6a33188bc4a231087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fa5e2d95cac2a)
    (.color (unpack 27 0x489188b4522510874321508834120500793c1dcec753a1cce47136974b859)
    (.color (unpack 19 0x3cde4f077b85c0df6f375b8db6d35dacd56a34da0cc)
    (.color (unpack 1 0x5a)
    .stop))))
    (.split 103
    (.color (unpack 32 0x753a5d0e773395c8e371365b0d268b3d9ccd6632d94c96431d8cc56230d84954680c0200)
    (.color (unpack 32 0x91486411f8f476391b8d466311288c421f0e86c2a110783416070280c01fcfd3b978ae53)
    (.color (unpack 17 0xf077bb1c2e06fb79badc6db69aed66ab51a6d0)
    (.color (unpack 7 0x45e190b84c11fe2a)
    .stop))))
    (.split 104
    (.color (unpack 33 0xeb753a5d0e773395c8e371365b0d268b3d9ccd6632d94c96431d8cc56230d2a060200c0200)
    (.color (unpack 27 0x4863f1e8ec72371a8cc622f1087c36110783409fcfd3b978ae562a94ca42a)
    (.color (unpack 15 0x48a411288c3a190b854260b0481c0600ff)
    (.color (unpack 13 0xef6fb79b6da6bb59aad469b41848d)
    .stop))))
    (.split 101
    (.color (unpack 40 0x91486411f8f476391b8d466311288c421f0e86c32170a84c220f0682c12070280c01fefe7ea30f2782f16cae56)
    (.color (unpack 27 0x3a5cce57238dc4d268b419ece66b3196ca64b218ec662b1186c24aa340800)
    (.color (unpack 16 0x8b9dcba5c2d164b0552a14ca4512813c942a)
    (.color (unpack 8 0x249208e46220480c03)
    .stop))))
    (.split 124
    (.color (unpack 40 0x91486411f8f476391b8d466311288c421f0e86c32170a84c220f0682c12070280c01fefe7ea30f2782f16cae56)
    (.color (unpack 27 0x3a5cce57238dc4d268b419ece66b3196ca64b218ec662b1186c24aa340800)
    (.color (unpack 16 0x8b9dcba5c2d164b0552a14ca4512813c942a)
    (.color (unpack 10 0x98492411c8c45220480c03)
    .stop))))
    (.split 125
    (.color (unpack 40 0x91486411f8f476391b8d466311288c421f0e86c32170a84c220f0682c12070280c01fefe7ea30f2782f16cae56)
    (.color (unpack 27 0x3a5cce57238dc4d268b419ece66b3196ca64b218ec662b1186c24aa340800)
    (.color (unpack 16 0x8b9dcba5c2d164b0552a14ca4512813c942a)
    (.color (unpack 12 0x26124904723114883d0903c0c03)
    .stop))))
    (.color (unpack 41 0xed753a5d0e773395c8e371365b0d268b3d9ccd6632d94c96431d8cc56230d8495468b85a2c1581c0c050200c0200)
    (.color (unpack 40 0x90c823f1e8ec72371a8cc622f1288c421f0e86c32170a84c220f0682c12070280c01fefe7ea30f05e2d95cac2a)
    (.color (unpack 34 0xe06f37198ba5c2d164b0552a14ca4512813c9c4d2612c94492411c8c452210c7e3e1e8f0240f)
    (.color (unpack 30 0x1e6f278bc1deee763adc2e06fb79badc6db69aed66ab51a6d03d9e8c86230980be34)
    (.color (unpack 27 0x489168a44a210e8642a11068240a00fe7e3c9dcec753a1cce471369b0d66a)
    .stop))))))))))))))
    (.split 174
    (.color (unpack 44 0x74ba1cee672b91c6e2693459ece66b2d94c96431d8cc56230d84964aa51229047a391a2e168b0560a038180a04018080200)
    (.color (unpack 40 0x91486411f8f476391b8d466311288c421f0e86c32170a84c220f0682c1207024622d14793c1dcbc5d2e16cae56)
    (.color (unpack 39 0x1c0de6e33168b2582a950a652289409e4e26930964a249208e4622910863f1f0f478210e87030170b04c240f)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6ea70b81bede6eb71b6da6cb61aed66ab51a6d0661ecf46230980be34)
    (.color (unpack 31 0x225108743215088341205007f3f1f4f8763a9d0e672389b4d86b351a4d06732990c642)
    .stop)))))
    (.split 168
    (.split 93
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733596ca64b218ec662b1186c24b255222e168b0560a038180a04018080200)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6e17037dbadc6db69b0d76b355a8d33e9f0f67a32990c66230980be34)
    (.color (unpack 3 0x379a0cc)
    (.color (unpack 1 0x100)
    .stop))))
    (.split 90
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6e17037dbadc6db69acd4401fcfc7d3e1ecf46b32990c66230980be34170b4582b)
    (.color (unpack 37 0xea74ba1cee672b91c6e26cb49a2cf6733596ca64b218ec662b1186c24b255220a038180a04018080200)
    (.color (unpack 7 0x379b0d76ab4da0cc)
    (.color (unpack 1 0x109)
    .stop))))
    (.split 89
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733596ca64b218ec662b1186c24b255222e168b0560a038180a04018080200)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6e17037dbadc6db69b0d76b355a8d33e9f0f67a32990c66230980be34)
    (.color (unpack 6 0x213058240e0300)
    (.color (unpack 3 0x379a0cc)
    .stop))))
    (.split 79
    (.color (unpack 39 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa445c2d160ac0a04018080200)
    (.color (unpack 33 0xf3793c5e0ef773b5d8eb70b81bede6eb71b6da6c35dacd56a34cfa7c3d9e8ca6230980be34)
    (.color (unpack 12 0x88c3a190b854260d058240e0300)
    (.color (unpack 1 0xd0)
    .stop))))
    (.split 80
    (.color (unpack 40 0x753a5d0e773395c8e371365a4d167b399acc65b2992c863b198ac461b092c95488b85a2c158180a04018080200)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6e17037dbcdd6e36db4d86bb59aad4699f4f87b3d194c86230980be34)
    (.color (unpack 10 0x2190b854260d058240e0300)
    (.color (unpack 1 0xd0)
    .stop))))
    (.split 81
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91170b4582b038180a04018080200)
    (.color (unpack 33 0xf3793c5e0ef773b5d8eb70b81bede6eb71b6da6c35dacd56a34cfa7c3d9e8ca6230980be34)
    (.color (unpack 10 0x2190b854260d058240e0300)
    (.color (unpack 1 0xd0)
    .stop))))
    (.split 73
    (.color (unpack 36 0x79bc9e2f077bb9daec75b85c0df6f375b8db6d365acd4401f4f87b3d194c86230980be34170b4582b)
    (.color (unpack 30 0x1d4e97439dcce57238dc4d268b3d9ccd6632d94c96431d8cc56230d84964aa440200)
    (.color (unpack 15 0x482251187436190b854260d058240e0300)
    (.color (unpack 5 0xd86bb55a6d0)
    .stop))))
    (.split 85
    (.color (unpack 37 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91038180a04018080200)
    (.color (unpack 35 0x3cde4f1783b9daec70b81badc41205007f3f1f4f87b3d1acd26832990c66230980be34170b4582b)
    (.color (unpack 13 0xef75b7dbcdb6d361aed66ab51a6d0)
    (.color (unpack 1 0x109)
    .stop))))
    (.split 88
    (.color (unpack 37 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91038180a04018080200)
    (.color (unpack 36 0x79bc9e2f077bb9daec75b85c0df6eb71b6da6b351007f3e9f0f67a32990c66230980be34170b4582b)
    (.color (unpack 8 0x8642e13058240e0300)
    (.color (unpack 6 0x1bcd86bb55a6d0)
    .stop))))
    (.split 137
    (.color (unpack 30 0x1e6f278bc1deee76bb1d6e17037dbcdd6e36db4d86bb59aad469b40f46230980be34)
    (.color (unpack 29 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91)
    (.color (unpack 22 0x883e1e8f05c2d160ac3017098481e0a038180a04018080200)
    (.color (unpack 6 0x235178140600ff)
    .stop))))
    (.split 72
    (.color (unpack 34 0x1d4e97439dcce57238dc4d9693459ece66b3196ca64b218ec662b1186c24b255222d160ac0200)
    (.color (unpack 33 0xf3793c5e0ef773b5d8eb70b81bede6eb71b6da6c35dacd56a34cfa7c3d9e8ca6230980be34)
    (.color (unpack 20 0x9148225118843e1d0d8642e150983c1a0b0481c0a0300)
    (.color (unpack 1 0xd0)
    .stop))))
    (.split 74
    (.color (unpack 37 0xf3793c5e0ef773b5d8eb70b81bedd6e36db4d66a200fe7e3e9f0f67a32990c66230980be34170b4582b)
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa440a04018080200)
    (.color (unpack 12 0x88c3a190b854260d058240e0300)
    (.color (unpack 6 0x1bcd86bb55a6d0)
    .stop))))
    (.split 84
    (.color (unpack 37 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91038180a04018080200)
    (.color (unpack 35 0x3cde4f1783bddced76385c0df6eb7102803f9f8fa7c3d9e8d66932990c66230980be34170b4582b)
    (.color (unpack 11 0x3adbcdb6d361aed66ab51a6d0)
    (.color (unpack 9 0x10c85c2a13058240e0300)
    .stop))))
    (.split 83
    (.color (unpack 37 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91038180a04018080200)
    (.color (unpack 34 0x1e6f278bb9da8240a00fe7e3e9f0f67a369b0d66a349a0ce653218cc4613017c8434170b4582b)
    (.color (unpack 19 0x3c1deec75b85c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 4 0x8642e1304)
    .stop))))
    (.split 28
    (.color (unpack 30 0x1d4e97439dcce57238dc4d9693459ece66b3196ca64b218ec662b1186c24b255222c)
    (.color (unpack 24 0x79bc9e2f077b850a8240a00fe7e3e9f0f67a35994c86230980be34)
    (.color (unpack 23 0x48a43208ec4a231087c3a1b0c85c2a130883c1a0b0481c06008c)
    (.color (unpack 18 0x1dced763adc0df6f375b8db6d361aed66ab51a6d0)
    .stop))))
    (.split 70
    (.color (unpack 33 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91168b05601)
    (.color (unpack 30 0x1e6f278bc1deee76bb1c2e06fb75b88240a00fe7e3e9f0f67a35994c86230980be34)
    (.color (unpack 21 0x12290c823b1288c421f0e86c32170a84c1e0d058240e0300)
    (.color (unpack 11 0x3adbcdb6d361aed66ab51a6d0)
    .stop))))
    (.split 71
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa445c2d160ac0200)
    (.color (unpack 33 0xf3793c5e0ef773b5d8e17037dbadc41205007f3f1f4f87b3d1b0d66932990c66230980be34)
    (.color (unpack 17 0x1229044a231087436190b854260d058240e0300)
    (.color (unpack 11 0x3adbcdb6d361aed66ab51a6d0)
    .stop))))
    (.split 29
    (.color (unpack 33 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91168b05601)
    (.color (unpack 27 0x3cde4f1783850a8441205007f3f1f4f87b3d1b0d66932990c66230980be34)
    (.color (unpack 21 0x12290c823b1288c421f0e86c32170a84c1e0d058240e0300)
    (.color (unpack 19 0x3bddced763adc0df6f375b8db6d361aed66ab51a6d0)
    .stop))))
    (.split 33
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa445c2d160ac0200)
    (.color (unpack 29 0xf3793c5e0e142a110481401fcfc7d3e1ecf46d361acd26832990c66230980be34)
    (.color (unpack 19 0x3bddced763adc0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 17 0x1229044a231087436190b854260d058240e0300)
    .stop))))
    (.split 82
    (.color (unpack 38 0x1e6f278bc1dced76385c0dd6e20902803f9f8fa7c3d9e8da6c359a8d26832990c66230980be34170b4582b)
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa440a04018080200)
    (.color (unpack 14 0x24520894461d0c85c2a13058240e0300)
    (.color (unpack 13 0xef75b7dbcdb6d361aed66ab51a6d0)
    .stop))))
    (.split 37
    (.color (unpack 39 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa445c2d160ac0a04018080200)
    (.color (unpack 30 0x1e6f278bc1c2854220902803f9f8fa7c3d9e8da6c359a8d26832990c66230980be34)
    (.color (unpack 19 0x3bddced763adc0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 14 0x24520894461d0c85c2a130682c120701)
    .stop))))
    (.split 39
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91170b4582b038180a04018080200)
    (.color (unpack 32 0x79bc9e2854220d0481401fcfc7d3e1ecf472369b0d66a349a0ce653218cc4613017c8434)
    (.color (unpack 21 0xf077bb9daec75b85c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 9 0x12290446190b854260873)
    .stop))))
    (.split 42
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91170b4582b038180a04018080200)
    (.color (unpack 23 0x3cde4f1783bddaec75b85c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 22 0x2448743215088341205007f3f1d8e873391c4e06f369b0d66a)
    (.color (unpack 21 0xee3e9f0f67a349a0ce6632990c66230980be43210f0680a)
    .stop))))
    (.split 41
    (.color (unpack 41 0xea74ba1cee672b91c6e26cb49a2cf6733596ca64b218ec662b1186c24b255222e168b0560a038180a04018080200)
    (.color (unpack 33 0x854220d0481401fcfc7d3e1ecf472389c0da6c359a8d26833998ca6431988c2602f90c8434)
    (.color (unpack 25 0xf3793c5e0ef773b5d8eb70b81bede6eb71b6da6c35dacd56a34da0cc)
    (.color (unpack 11 0x48a41118642e1287431d8e873)
    .stop))))
    (.split 279
    (.split 122
    (.color (unpack 12 0x7238dc4964a8f4240f0300c0400)
    (.color (unpack 7 0x489168a441e4ec6e)
    (.color (unpack 5 0xc76330d8491)
    .stop)))
    (.split 98
    (.color (unpack 11 0x395c8e3712592a3d0900c0400)
    (.color (unpack 7 0x489168a441e4ec6e)
    (.color (unpack 7 0x31d8cc56230d8491)
    .stop)))
    (.split 123
    (.color (unpack 15 0x399cae471b892c951e8481e060200c0400)
    (.color (unpack 11 0x32d94c96431d8cc56230d8491)
    (.color (unpack 5 0x12245a28f276)
    .stop)))
    (.split 243
    (.color (unpack 20 0x72b91c6e263b1986964aa441e0a038180a04018080200)
    (.color (unpack 10 0x2448b45220f2763a1ccde6e)
    (.color (unpack 5 0x431f0f47812)
    .stop)))
    (.split 125
    (.color (unpack 18 0x1a4d16833d9ccd6632d94c96431d8cc56230d8491)
    (.color (unpack 16 0x74b99cae471b892c951e8481e060200c0400)
    (.color (unpack 2 0x24479)
    .stop)))
    (.color (unpack 39 0x3c9e2f077bb9daec75385c0df6f375b8db6d365b0d76b355a8d369345a0ce66b3194c96431588c361184c05f)
    (.color (unpack 32 0x75ba5d0e773395c8e37133d96c7632592a911a0b85a2c158481e0a038180a04018080200)
    (.color (unpack 27 0x489168a4421d0c854220d0481401fcfc793b1d0e672389c0de6e369b0d66a)
    (.color (unpack 13 0x7c349a0ce6632990c643210f87a3c)
    .stop)))))))))
    (.split 255
    (.split 101
    (.color (unpack 20 0x71b89a4d16833d9ccd6632d94c96431d8cc56230d8491)
    (.color (unpack 14 0x1d2e672b912c950b84c24060200c0400)
    (.color (unpack 3 0x1dc8818)
    .stop)))
    (.split 124
    (.color (unpack 20 0x71b89a4d16833d9ccd6632d94c96431d8cc56230d8491)
    (.color (unpack 14 0x1d2e672b912c950b84c24060200c0400)
    (.color (unpack 5 0x77261148818)
    .stop)))
    (.split 105
    (.color (unpack 24 0x7539db0d76ab4da4d16833d9ccd6632d94c96431d8cc56230d8491)
    (.color (unpack 14 0x1d2e873395c8e3712592a130900c0400)
    (.color (unpack 2 0xee18)
    .stop)))
    (.split 125
    (.color (unpack 20 0x71b89a4d16833d9ccd6632d94c96431d8cc56230d8491)
    (.color (unpack 16 0x74b99cae44b2547a17098481e060200c0400)
    (.color (unpack 5 0x77261148818)
    .stop)))
    (.split 104
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa440c04018080200)
    (.color (unpack 13 0xef75b7dbcdb6d361aed66ab51a6d0)
    (.color (unpack 1 0x77)
    .stop)))
    (.split 103
    (.color (unpack 33 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91018080200)
    (.color (unpack 18 0x1e0ef76385c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 1 0x77)
    .stop)))
    (.color (unpack 32 0x452210e8642a11068240a00fe7e3b9d8ea74399c8e270379b8da6c359a8cc4e269309645)
    (.color (unpack 32 0x79bc9e2f077bb9daec75b85c0df6f375b8db6d361aed66ab51a6d03d9e8c86230980be34)
    (.color (unpack 29 0xea74ba1cee672b91c6e26cb49a2cf6733598cb6532590c76331588c3612592a91)
    (.color (unpack 26 0xc644219087e3e1e8f05c2d160ac3017098481e0a038180a04018080200)
    .stop))))))))))
    (.color (unpack 41 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e050180231168a3c9e0ee5e2e16cae56)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6e17037dbadc6db69a8803f9f8fa7c3d9e8d66932990c66230980be34)
    (.color (unpack 33 0xea74ba1cee671b89bcd96c35dacd569b49a2d067b399acc65b2992c863b198ac461b092a91)
    (.color (unpack 31 0x2210e8642a110682409d8ea74399c8e270379b8da6c351a0ce6627134984b229108642)
    (.color (unpack 25 0xe5722587e3e1e8f05c2d160ac3017098481e0a038180a04018080200)
    .stop)))))))))))))))))))))))))))))))
    (.split 171
    (.split 66
    (.color (unpack 31 0x4863f1e8ec72371a8cc622f128843e1d0d8441e0d0581c0a028c3c1dcbc57298a85227)
    (.color (unpack 21 0xe2693459ccd6632d94c96431d8cc56230d84964aa451e8d)
    (.color (unpack 14 0x1c2df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 11 0x48a41118642e15098222d1479)
    .stop))))
    (.split 106
    (.color (unpack 38 0x1d4e97439dcce57238dc4de6db69b2d86bb59aad469b49a2d067b399acc65b2992c863b198ac461b091e8d)
    (.color (unpack 27 0x4823f1e8ec72371a8cc622f128843e1d0d8642e15098441e0d058240e0501)
    (.color (unpack 10 0x1d6964aa440c04018080200)
    (.color (unpack 9 0x57299485429138942612)
    .stop))))
    (.split 109
    (.color (unpack 38 0x1d4e97439dcce57238dc4de6db69b2d86bb59aad469b49a2d067b399acc65b2992c863b198ac461b091e8d)
    (.color (unpack 25 0x11f8ec72371a8cc622f0f87436190b85426110783416090381404ae2a)
    (.color (unpack 13 0xeb4b255220a038180a04018080200)
    (.color (unpack 9 0x53290a44e25108602612)
    .stop))))
    (.split 116
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd6632d94c964315885f)
    (.color (unpack 26 0x1d2e873395c8e3712592a34170b4582b098481e0a038180a04018080200)
    (.color (unpack 12 0x8dc6a33188bc220f06814045429)
    (.color (unpack 7 0x31d8cc3612451e8d)
    .stop))))
    (.split 102
    (.color (unpack 30 0x1d4e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa451e8d)
    (.color (unpack 30 0x2431f8f476391b8d4663117894421f0e86c2a11078341609038140518782f15c5429)
    (.color (unpack 19 0x3c9e0ef76385c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 7 0x48a41118642e1279)
    .stop))))
    (.split 112
    (.color (unpack 40 0x75ba9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d2c9548a3c582b038180a04018080200)
    (.color (unpack 22 0x1e0ef773b5d8e17037dbcdd6e36db4d86bb59aad469b41848d)
    (.color (unpack 20 0x8e46e35198c45e1f0e86c2a1107834160903814045429)
    (.color (unpack 4 0x904321709)
    .stop))))
    (.split 113
    (.color (unpack 42 0x1d4e97439dcce57238dc4d9693459ece66b2d94c96431d8cc56230d84964aa451e8d168b0560a038180a04018080200)
    (.color (unpack 22 0x1e0ef773b5d8eb70b81bede6eb71b6da6c35dacd56a34da0cc)
    (.color (unpack 19 0x472371a8cc622f0d85c2a130883c1a0b0481c0a022a)
    (.color (unpack 3 0xa42612)
    .stop))))
    (.split 114
    (.color (unpack 43 0x3a9d2e873b99cae471b89b2d268b3d9ccd65b2992c863b198ac461b092c9548a3d1a2e168b0560a038180a04018080200)
    (.color (unpack 20 0x77bb9daec75b81bede6eb71b6da6c35dacd56a34da0cc)
    (.color (unpack 18 0x2391b8d466311786c2a130883c1a0b0481c0a022a)
    (.color (unpack 5 0x291384c240f)
    .stop))))
    (.split 134
    (.color (unpack 40 0x78bc1deee76bb1d6ea74ba1cee671b85c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb653258a34)
    (.color (unpack 22 0x1cae44b0f45c2d160ac3017098481e0a038180a04018080200)
    (.color (unpack 13 0x11b8d466311783c1a0b03814045429)
    (.color (unpack 11 0x38990c76331186c24aa451e8d)
    .stop))))
    (.split 135
    (.color (unpack 40 0x78bc1deee76bb1d6ea74ba1cee671b85c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb653258a34)
    (.color (unpack 22 0x1cae44b0f45c2d160ac3017098481e0a038180a04018080200)
    (.color (unpack 13 0x11b8d466311783c1a0b03814045429)
    (.color (unpack 11 0x38990c76331186c24aa451e8d)
    .stop))))
    (.split 136
    (.color (unpack 45 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb65324f46230980be34)
    (.color (unpack 24 0x72b912c3e1e8f05c2d160ac3017098481e0a038180a04018080200)
    (.color (unpack 13 0xe3713218ec662b1186c24aa451e8d)
    (.color (unpack 4 0x8d45e0501)
    .stop))))
    (.split 108
    (.color (unpack 37 0xea74ba1cee672b91c6e26f369b2d86bb59aad469b49a2d067b399acc65b2992c863b198ac461b091e8d)
    (.color (unpack 26 0x2411f8f476391b8d46631178843e1d0d8642e15098441e0d058240e0501)
    (.color (unpack 14 0xae56299488e2a1489c4a210e8602612)
    (.color (unpack 10 0x1d6964aa440c04018080200)
    .stop))))
    (.split 115
    (.color (unpack 39 0x3cde4f1783bddced763add4e770b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b3196ca64b218ac4)
    (.color (unpack 26 0x1d2e873395c8e3712592a34170b4582b098481e0a038180a04018080200)
    (.color (unpack 15 0x46e35198c45e1107834160702808a85227)
    (.color (unpack 7 0x31d8cc3612451e8d)
    .stop))))
    (.split 131
    (.color (unpack 44 0x77bb9daec753a5d0e773395c6e06fb79badc6db69b2d86bb59aad469b49a2d067b399acc65b2992c862b1186c2468b4582b)
    (.color (unpack 18 0x2391b8d466311786c2a130883c1a0b0481c0a022a)
    (.color (unpack 18 0x1d6e47131d8c964aa451e0a038180a04018080200)
    (.color (unpack 7 0xa44e180b84c240f)
    .stop))))
    (.split 137
    (.color (unpack 45 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb65324f46230980be34)
    (.color (unpack 22 0x883e1e8f05c2d160ac3017098481e0a038180a04018080200)
    (.color (unpack 16 0x72b91c6e26431d8cc56230d84964aa451e8d)
    (.color (unpack 4 0x8d45e0501)
    .stop))))
    (.split 67
    (.color (unpack 31 0x4863f1e8ec72371a8cc622f128843e1d0d854220f0682c12070280a30f0772f15c5429)
    (.color (unpack 28 0x753a1cee471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa451e8d)
    (.color (unpack 22 0x1e6f278bc1deed76385c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 9 0x12290446190b84a2d1479)
    .stop))))
    (.split 103
    (.color (unpack 35 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa451e8d018080200)
    (.color (unpack 29 0x1218fc7a3b1c8dc6a33188bc4a210f874361107834160702809dcbc57298a85227)
    (.color (unpack 18 0x1e0ef76385c0df6f375b8db6d361aed66ab51a6d0)
    (.color (unpack 8 0x91482230c85c2a1304)
    .stop))))
    (.split 110
    (.color (unpack 38 0x1d4e97439dcce57238dc4d9693459ece66b3196ca64b218ec662b1186c24b255228f468b05604018080200)
    (.color (unpack 28 0x79bc9e2f077bb9daec75b85c0df6f375b8db6d361aed66ab51a6d03d188c234)
    (.color (unpack 24 0x9047637198c45e25118843e1d0d8642e15098441e0d058240e0501)
    .stop)))
    (.split 118
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b30f67a31184c05f)
    (.color (unpack 26 0x1d2e672b912c951e8f0682e168b05617098481e0a038180a04018080200)
    (.color (unpack 15 0x38dc4cb6532590c76331588c3612451e8d)
    (.color (unpack 9 0x11b8d4663117814045429)
    .stop))))
    (.split 132
    (.color (unpack 45 0xef773b5d8ea74ba1cee672b8dc0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb6532590c56230d848d170b4582b)
    (.color (unpack 18 0x2391b8d466311786c2a130883c1a0b0481c0a022a)
    (.color (unpack 18 0x1d6e47131d8c964aa451e0a038180a04018080200)
    (.color (unpack 10 0x5227128843a180b84c240f)
    .stop))))
    (.split 133
    (.color (unpack 46 0x1dced763a9d2e873b99cae371381bede6eb71b6da6cb61aed66ab51a6d268b419ece66b3196ca64b218ec56230d848d170b4582b)
    (.color (unpack 18 0x2391b8d466311786c2a130883c1a0b0481c0a022a)
    (.color (unpack 16 0x75b918c964aa451e0a038180a04018080200)
    (.color (unpack 11 0xa44e251087438180b84c240f)
    .stop))))
    (.split 104
    (.color (unpack 36 0x75ba9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d2c9548a3c0c04018080200)
    (.color (unpack 26 0x2431f8f476391b8d466311787c220f023b978ae562a94ca42a1489c4a21)
    (.color (unpack 16 0x9148225118843a1b0c85c2a130682c120701)
    (.color (unpack 14 0x1dedf6f36db4d86bb59aad469b41848d)
    .stop))))
    (.split 111
    (.color (unpack 43 0x3a9d2e873b99cae471b89b2d268b3d9ccd6632d94c96431d8cc56230d84964aa451e8d170b4582b038180a04018080200)
    (.color (unpack 26 0x1e6f278bc1deee76bb1d6e17037dbcdd6e36db4d86bb59aad469b40be34)
    (.color (unpack 25 0x1208ec6e35198c45e251087c3a1b0c85c2a130883c1a0b0481c0a022a)
    .stop)))
    (.split 130
    (.color (unpack 38 0x1d4e97439dcce57238dc4de6db69b2d86bb59aad469b49a2d067b399acc65b2992c863b198ac461b091e8d)
    (.color (unpack 28 0x8fc7a3b1c8dc6a33188bc421f0e86c32170a84c220f0682c1207028095cac2a)
    (.color (unpack 16 0x2a94ca447230a44e251087438180b84c240f)
    (.color (unpack 13 0xeb4b255220a038180a04018080200)
    .stop))))
    (.split 129
    (.color (unpack 38 0x1d4e97439dcce57238dc4de6db69b2d86bb59aad469b49a2d067b399acc65b2992c863b198ac461b091e8d)
    (.color (unpack 29 0x1208fc7a3b1c8dc6a33188bc421f0e86c32170a84c220f0682c1207028095cac2a)
    (.color (unpack 17 0x552a14ca447230a44e251087438180b84c240f)
    (.color (unpack 13 0xeb4b255220a038180a04018080200)
    .stop))))
    (.color (unpack 41 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e05014622d14793c1dcbc5d2e16cae56)
    (.color (unpack 33 0x1173a968b2582a950a652289409e4e26930964a249208e46229107e2a1489c4a210e8703017)
    (.color (unpack 31 0x3a9cede6db65b0d76b355a8d369345a0cf6733598cb6532590c76331588c3612451e8d)
    (.color (unpack 31 0x3cde4f1783bddced763adc2e06fb75b8da401fcfc7d3e1ecf46b34994c86331184c05f)
    (.color (unpack 29 0xe974399cae471b892c951f0f47834170b4582b098481e0a038180a04018080200)
    .stop))))))))))))))))))))))))))))))
    (.split 153
    (.split 93
    (.color (unpack 25 0xf1773b5d8eb753a1b07d3e1ecf4653218cc4613017c682e168b0560a)
    (.color (unpack 23 0x3cde4f077ba5cee17037dbcdd6e36db4d96bb59aad469b49a2d0)
    (.color (unpack 12 0x803f5f2f77b3d5e8bd5e2ed74b9)
    .stop)))
    (.split 89
    (.color (unpack 25 0xf1773b5d8eb753a1b07d3e1ecf4653218cc4613017c682e168b0560a)
    (.color (unpack 23 0x3cde4f077ba5cee17037dbcdd6e36db4d96bb59aad469b49a2d0)
    (.color (unpack 19 0x416090380c01fcfd7d3e5f0f77b3d5e8bd5e2ed74b9)
    (.color (unpack 1 0x109)
    .stop))))
    (.split 119
    (.color (unpack 25 0xf3793c5e0ee76bb1c2e06eb70fa7c3d9e8d26832990c66230980be34)
    (.color (unpack 20 0x77badd4e97439dbede6db69b2d86bb59aad469b49a2d0)
    (.color (unpack 16 0x3390c843e1e8f05c2d160ac2e16098481e0a)
    (.color (unpack 8 0x89bfdf0c05faf57219)
    .stop))))
    (.split 120
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d1681ecf46230980be34)
    (.color (unpack 18 0xcc44219087e3e1e8f05c2d160ac2e16098481e0a)
    (.color (unpack 11 0x45a26f860b017ebd5d2e44419)
    (.color (unpack 5 0x7d3e194c863)
    .stop))))
    (.split 121
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b40f67a31184c05f1a0b4582b)
    (.color (unpack 19 0x45e2d137c3ddecf57a30580bf5eaf176ba5c8a04419)
    (.color (unpack 17 0x662210c843f1f0f4782e0d0602e16098481e0a)
    (.color (unpack 5 0x7d3e194c863)
    .stop))))
    (.split 139
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b40f67a31184c05f1a0b4582b)
    (.color (unpack 23 0x45e2d137c3ddecf57a30580bf5eaf176ba5c8a04c231107c3c19)
    (.color (unpack 17 0x44219087e3e1e8f05c1b0d0602e16098481e0a)
    (.color (unpack 2 0xc863)
    .stop))))
    (.split 140
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b40f67a31184c05f1a0b4582b)
    (.color (unpack 19 0x1988a44219087e3e1e8f05c1c0d8602e16098481e0a)
    (.color (unpack 18 0x22d137c30580bf5eaf176ba5c8a046220f8783419)
    (.color (unpack 5 0x7d3e194c863)
    .stop))))
    (.split 138
    (.color (unpack 42 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d1681ecf46230980be34170b4582b)
    (.color (unpack 28 0x8bc5a2b1489bfdf8fb7d3e5f0f77b3d5e8c1602fd7abc5dae972281308c441e)
    (.color (unpack 18 0x8843210fc7c3d1e07c361a0c8602e16098481e0a)
    (.color (unpack 1 0x63)
    .stop))))
    (.split 290
    (.color (unpack 42 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d1681ecf46230980be34170b4582b)
    (.color (unpack 30 0x22f168ac5226f860b017ebd5e2ed74b9290a85228138984a241188842200f8783419)
    (.color (unpack 16 0x3e9f0d26833998ca643192c86421f8f8780a)
    (.color (unpack 15 0x1208e46229107a1d0e06c30170b04c240f)
    .stop))))
    (.color (unpack 48 0x90c823f1e8ec6e35198c45e2b1489446210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e5eef67abd178bb5d15cac2a)
    (.color (unpack 46 0xdc582a950a652289409e4e26930964a249208e46229107e3e1e8f04e26128904622108803e1e0e870361a0c8602e16098481e0a)
    (.color (unpack 42 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d1681ecf46230980be34170b4582b)
    (.color (unpack 35 0x225108743215088341205007f3f1f4f8763a9d0e672389c0de6d361acd4693419ccc653218c8642)
    (.color (unpack 15 0x4722d137c30580bf5eae4bc5c2d9685228)
    .stop))))))))))))))
    (.split 152
    (.color (unpack 44 0x8d46631178b456291381401fefe7ebf1f6fa7cbe1eef67abd182c05faf97abc5dae972b85b95ca62a148a04e26128904622)
    (.color (unpack 43 0x1b8b4592c154a852289409e4e26930964a249208e462291086421f8f87a3c108803e1e0e870361a0c8602e160a84c240f)
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d2e873b85c0df6f375b8db6d365b0d76b355a8d3691ecf46230980be34170b4582b)
    (.color (unpack 36 0x91486411f8f476391b89446210f87436190b85426110783416090380a31168a3c9e0ee5e2e970b656)
    (.color (unpack 33 0x894421d0c854220d0481401fcfc7d3e1d8ea74399c8e270379b4d86b351a4d06733194c863)
    .stop)))))
    (.split 177
    (.color (unpack 42 0x1d0e773395c8e3713499ece66b2d94c96431d8cc56230d84a14b255289349245208f47234560a038180a04018080200)
    (.color (unpack 39 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609034622d14793c1dcbc5d2e16cae56)
    (.color (unpack 39 0x3cde4f1783bddced763add4e970b81bede6eb71b6da6cb61aed66ab51a6d168330f67a31184c05f1a0b85a2c)
    (.color (unpack 37 0x6e33168b2582a950a652289409e4e26930964a249208e4622910863f1f0f4781d0e0602e1609848220f)
    (.color (unpack 33 0x894421d0c854220d0481401fcfc7d3e1d8ea74399c8e270379b4d86b351a4d06732990c642)
    .stop)))))
    (.split 167
    (.split 60
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a130883c1a0b0481a31168a44a20f2783b9d8bc57)
    (.color (unpack 24 0x7037dbcdd6e36db4d86bb59aad469b49a2d066b3192c86331588c3)
    (.color (unpack 14 0x2371a8cc622f158a40a03007fbf9fa2a)
    (.color (unpack 5 0xf3793c1dee1)
    .stop))))
    (.split 66
    (.color (unpack 36 0x90c7e3d1d8e46e35198c45e2b14894421f0e86c220f0682c0e0501803fdfcfd461e0bc57298a85227)
    (.color (unpack 23 0x389bcd86bb59aad369345a0ce66b3196ca64b218ec662b118695)
    (.color (unpack 12 0x91482230c85c2a130445a28f277)
    (.color (unpack 7 0x385bedd6e36db4d4)
    .stop))))
    (.split 62
    (.color (unpack 35 0x48a43208fc7a3b1c8dc66311288c421f0e86c32170a84c220f0682c12068c45a2912883c9e0ee5e)
    (.color (unpack 29 0xec7037dbcdd6e36db4d96c35dacd56a34da4d1683399acc6532590c76331588c3)
    (.color (unpack 10 0x235178ac520501803fdfcfd)
    (.color (unpack 6 0x1e6f278bc1dee1)
    .stop))))
    (.split 63
    (.color (unpack 36 0x91486411f8f476391b8cc6225118843e1d0d8642e15098441e0d058240e0501803f9fa8c45a28f278)
    (.color (unpack 29 0xed7539dc6e26f365b0d76b355a6d268b419ece66b3196ca64b218ec662b118695)
    (.color (unpack 16 0x79bc9e2f077bb9d8e17037dbadc6db69a87a)
    (.color (unpack 3 0x45628ff)
    .stop))))
    (.split 99
    (.color (unpack 38 0x23f1e8e46e35198c45e2b1484409fe8c3c178ba5c2d968b2582b958aa54299489447150a44e2512084401d)
    (.color (unpack 27 0x48a43208ec4a231087c3a1b0c85c2a130783416090380c01fcfd45a28f277)
    (.color (unpack 22 0x1cee471b89bcd9693459ece66b3196ca64b218ec662b118695)
    .stop)))
    (.split 10
    (.color (unpack 37 0x1218fc7a3b1c8dc6a33188bc5629128843e1d0d854220f0682c12070280c01fefe7e978b65a2b9585429)
    (.color (unpack 27 0x489188b4522510874321508834120500793c1dcec753a1cce47136974b859)
    (.color (unpack 19 0x3cde4f077b85c0df6f375b8db6d35dacd56a34da0cc)
    (.color (unpack 5 0x12088c321709)
    .stop))))
    (.split 69
    (.color (unpack 35 0x3cde4f1783bddced763add4e873b85c0df6f375b8db6d365b0d76b355a8d33e9f0f67a31184be34)
    (.color (unpack 31 0x486411f8f47637188a44a231087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fa8c)
    (.color (unpack 23 0x3a5cce57238dc4d268b419ece66b3196ca64b218ec662b118695)
    (.color (unpack 1 0x122)
    .stop))))
    (.split 67
    (.color (unpack 36 0x90c7e3d1d8e46e35198c45e2b14894421f0e86c2a11078341609038140600ff7f3f518782f15c5429)
    (.color (unpack 31 0x3b5d4e873b91c6e26f365b0d76b355a6d268b419ece66b3196ca64b218ec662b118695)
    (.color (unpack 14 0x1e6f278bc1deec70b81bedd6e36db4d4)
    (.color (unpack 10 0x2452088c32170945a28f277)
    .stop))))
    (.split 15
    (.color (unpack 39 0x486411f8f476391b8d46631178ac5225118843e1d0d8642e15098441e0d058240e0501803fdfcfd461e0bc57)
    (.color (unpack 30 0x1e6f278bc1deed76385c0df6f375b8db6d365b0d76b355a8d368b419acc64b21887a)
    (.color (unpack 16 0x44a210e8642a11068240a00fe7d3d9d0e672)
    (.color (unpack 7 0x489168a3c9dcec75)
    .stop))))
    (.split 61
    (.color (unpack 34 0x1daec7539dc0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb6532590c76331588c3)
    (.color (unpack 31 0x48a43208fc7a3b1c89446210f87436190b8542611044622d14894421d0c793c1dcec5e)
    (.color (unpack 17 0x11b8d46631178ac520f0682c0e0501803fdfcfd)
    (.color (unpack 12 0x79bc9e2f077bb9c27d3d9e8c461)
    .stop))))
    (.split 23
    (.color (unpack 38 0x1daec75ba9d0e771b89c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb6532590c76331588c3)
    (.color (unpack 34 0x245219047e3d1d8dc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd4622cf278)
    (.color (unpack 16 0x45225108743215088341205007f3f1dcec6b)
    (.color (unpack 16 0x79bc9e2f077bb9c27d3e1ecf46531184c05f)
    .stop))))
    (.split 18
    (.color (unpack 38 0x243208fc7a3b1c8dc6a33188bc56291288c421f0e86c32170a84c220f0682c12070280c01fefe7ea30f05e)
    (.color (unpack 36 0x793c5e0ef773b5d8ea70b81bede6eb71b6da6cb61aed66ab51a6d268b419ccd6632992c862b118661)
    (.color (unpack 24 0x79a1d0c854220d0481401fcfc7d3e1ecf472389b4d86b351a4ca62)
    (.color (unpack 11 0x489168a44a20f2773b1d4e873)
    .stop))))
    (.split 19
    (.color (unpack 37 0x1219047e3d1d8e46e33188a44a231087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fa8c459e4f05e)
    (.color (unpack 35 0x3b5d8eb7539dc0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb6532590c76331588c3)
    (.color (unpack 24 0x91229128843a190a8441a0902803f9f8ee763a1cce471369b0d66a)
    (.color (unpack 17 0xf3793c5e0ef77384fa7c3d9e8d26532188c25f)
    .stop))))
    (.color (unpack 41 0x12290c823f1e8ec72371a8cc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd4622cf2782f16cae56)
    (.color (unpack 39 0x3add4e97439dcce57238dc4d9693459ece66b3196ca64b218ec662b118695170b4582b038180a04018080200)
    (.color (unpack 35 0x45e2b143b974b85a2c960aa5429948a250279389a4c251249047231105429138944821100743818)
    (.color (unpack 34 0x114894421d0c854220d0481401fcfc7d3e1d8ea74399c8e270379b8da6c359a8d26833998ca4b)
    (.color (unpack 31 0x3cde4f1783bddced76385c0df6f375b8db6d361aed66ab51a6d03d9e8c86230980be34)
    .stop))))))))))))))))))
    (.split 151
    (.color (unpack 44 0x5a974b85a2c960aa5429948a250279389a4c259289248239188a441f8f87a3c108803e1d0e06c34190c05c2c150a04c240f)
    (.color (unpack 42 0x233188bc5a2b1489c09fefe7e3edf4f97c3ddecf57a30580bf5f2f578bb5d2e570b75b2d054291409c4c251208c441e)
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d2e873b85c0df6f375b8db6d365b0d76b355a8d33d9e8c86230980be34170b4582b)
    (.color (unpack 38 0x245219047e3d1d8e46e351288c421f0e86c32170a84c220f0682c120701803f5188b451e4f0772f16cae56)
    (.color (unpack 35 0x225108743215088341205007f3f1f4f8763a9d0e672389c0de6e369b0d66a349a0ce663298c8642)
    .stop)))))
    (.split 154
    (.split 28
    (.color (unpack 39 0x3cde4f1783bddced763add4e97439dcce17037dbcdd6e36db4d96c35dacd56a34da4d1681e8c4613017c682c)
    (.color (unpack 28 0x90c823b1288c421f0e86c32170a84c220f0682c120701803f9fafa7cbd5e8ba)
    (.color (unpack 9 0x122462150481401fcfc6b)
    (.color (unpack 5 0x7d3e1ecca64)
    .stop))))
    (.split 63
    (.color (unpack 36 0x91486411f8f476391b8cc6225118843e1d0d8642e15098441e0d058240e0501803f9fa8c45a28f278)
    (.color (unpack 29 0xf3793c5e0ef773b5d8ea73b85c0df6f375b8db6d365b0d76b355a8d369345a07a)
    (.color (unpack 18 0x22b1489bfdf8fb7d3e5f0f77b3d5e8c05eaf176ba)
    .stop)))
    (.split 66
    (.color (unpack 39 0x46e35198c45e2d158a44e1102803fdfcfd7e3edf4f97c3ddecf57a30580bf5eaf176ba2b94c54291409c4c22)
    (.color (unpack 30 0x245219047e3d1d8e44a231087c3a1b0c85c2a130783416090380a31168a3c9e0ee5e)
    (.color (unpack 16 0x70b7dbcdd6e36db4d86bb59aad469b49a2d0)
    .stop)))
    (.split 62
    (.color (unpack 35 0x48a43208fc7a3b1c8dc66311288c421f0e86c32170a84c220f0682c12068c45a2912883c9e0ee5e)
    (.color (unpack 27 0x46a2f168ac52270280c01fefe7ebf1f6fa7cbe1eef67abd182c05eaf176ba)
    (.color (unpack 24 0x79bc9e2f077bb1c2e06fb79badc6db69b2d86bb59aad469b49a2d0)
    .stop)))
    (.split 69
    (.color (unpack 35 0x3cde4f1783bddced763add4e873b85c0df6f375b8db6d365b0d76b355a8d33e9f0f67a31184be34)
    (.color (unpack 32 0x8dc62291387c3611078341609038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c05eaf176ba)
    (.color (unpack 15 0x48a43208fc7a3b1288c421d0c85c2a128c)
    (.color (unpack 5 0xe973349a2d0)
    .stop))))
    (.split 60
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a130883c1a0b0481a31168a44a20f2783b9d8bc57)
    (.color (unpack 32 0x8dc6a33188bc5a2b1489c0a00ff7f3f5f8fb7d3e5f0f77b3d5e8c1602fd7abc5dae85428)
    (.color (unpack 21 0xf3793c1dee17037dbcdd6e36db4d86bb59aad469b49a2d0)
    (.color (unpack 1 0x101)
    .stop))))
    (.split 102
    (.color (unpack 33 0x12290c823f1e8ec72371288c421f0e86c32170a84c220f0682c12070280c01fcfd461e4f05e)
    (.color (unpack 31 0x46a33188bc5a2b1489bfdf8fb7d3e1eef67abd182c05faf578bb5d15c5429140984419)
    (.color (unpack 26 0x1e4f077bb1d4e873b99c2e06fb79badc6db69b2d86bb59aad469b49a2d0)
    (.color (unpack 1 0xf9)
    .stop))))
    (.split 68
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b40f46230980be34)
    (.color (unpack 32 0x8dc621f0d85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f87bbd9eaf45eaf176ba)
    (.color (unpack 16 0x91486411f8f47625118843a188c45a28f278)
    (.color (unpack 7 0x225007f3e9f0f665)
    .stop))))
    (.split 67
    (.color (unpack 36 0x8dc6a33188bc5a2b1489c2205007fbf9fafc7dbe9f2f87bbd9eaf460b017ebd5e2ed7457150a45022)
    (.color (unpack 30 0x245219047e3d1d8e44a231087c3a1b0c85c2a130783416090380a31168a3c9e0ee5e)
    (.color (unpack 28 0x79bc9e2f077bb5d8ea7439dc2e06fb79badc6db69b2d86bb59aad469b49a2d0)
    .stop)))
    (.split 27
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a07a31184c05f1a0b4582b)
    (.color (unpack 29 0x1219047a3b1288c421f0e86c32170a84c220f0682c120701803f9fafa7cbd5e8ba)
    (.color (unpack 24 0x44a1d0c854220d0481401fcfc7d3e1ece46d361acd46934194c863)
    (.color (unpack 4 0x91231168a)
    .stop))))
    (.split 61
    (.color (unpack 37 0x11b8d46631178b456291387c36110783416070280c01fefe7ebf1f6fa7cbe1eef67abd182c05eaf176ba)
    (.color (unpack 32 0x79bc9e2f077bb9daec7539dc2e06fb79badc6db69b2d86bb59aad469b49a2d03d9e8c461)
    (.color (unpack 21 0x12290c823f1e8ec7225118843a190b85426088c3c9e0ee5e)
    (.color (unpack 8 0x45a29128843a18fa76)
    .stop))))
    (.split 24
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b40f46230980be34)
    (.color (unpack 37 0x1219047e3d1d8dc4a231087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fafb7d3e5eef67abd176ba)
    (.color (unpack 21 0x894421d0c854220d0481401fcfc7d3e1ecda6c359a4ca64)
    (.color (unpack 5 0x1224622d1479)
    .stop))))
    (.split 23
    (.color (unpack 36 0x79bc9e2f077bb9daec75ba9d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b40f67a31184c05f)
    (.color (unpack 32 0x8dc621f0d85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f87bbd9eaf45eaf176ba)
    (.color (unpack 19 0x22d14894421d0c854220d0481401fcfc7d3e1d8d665)
    (.color (unpack 15 0x48a43208fc7a3b1288c421d0c461e4f077)
    .stop))))
    (.split 26
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a07a31184c05f1a0b4582b)
    (.color (unpack 29 0x12290c823f1e8ec4a231087c3a1b0c85c2a130883c1a0b0481c0600fe7ebe5e88c)
    (.color (unpack 26 0x1168a44a210e8642a11068240a00fe7e3c9d8e873391c4da6c359a8d268)
    (.color (unpack 6 0xfa7c3d994c863)
    .stop))))
    (.split 15
    (.color (unpack 38 0x2371a8cc622f168ac52270f86c220f0682c12070280c01fefe7ebf1f6fa7cbe1eef67abd180bd5e2ed7457)
    (.color (unpack 26 0x1e6f278bc1deed76385c0df6f375b8db6d365b0d76b355a8d368b40f67a)
    (.color (unpack 20 0x91486411f8f476391288c421d0c85c2a128c3c9e0ee5e)
    (.color (unpack 19 0x22d14894421d0c854220d0481401fcfa763a9d0e672)
    .stop))))
    (.split 10
    (.color (unpack 34 0x2391b8d46631178b45629138440a00ff7f3f5f8fb7d3e1eec1602fd7abc2f16cb4572b0a85228)
    (.color (unpack 27 0x489188b4522510874321508834120500793c1dcec753a1cce47136974b859)
    (.color (unpack 27 0x486411f8f47625118843e1d0d8642e150983c1a0b0481c05f2f67abd176ba)
    (.color (unpack 18 0x1e6f2783bdc2e06fb79badc6db69aed66ab51a6d0)
    .stop))))
    (.split 5
    (.color (unpack 42 0x2391b8d46631178b456291384409fefe7e3edf4f87bbd9eac1602fd7abc5d95cac552a14ca42a148a04e26128904622)
    (.color (unpack 38 0x245214622d14894421d0c854220d04813c9e0ee763a9d0e672389c0de6d2f174b85b2d164b0512813c9c4a)
    (.color (unpack 25 0x1208fc7a3b1288c421f0e86c32170a84c1e0d058240e03007ebe5e8ba)
    (.color (unpack 8 0x79bc9e0dd6e36db4d4)
    .stop))))
    (.split 7
    (.color (unpack 38 0x2391b8d46631178b456291384409fefe7e3edf4f87bb0580bf5e978b65a2c15cac552a14c54291409c4c22)
    (.color (unpack 30 0x2448c45a29128843a190a8441a0902803c9e0ee763a9d0e672389c0de6d2e970b251)
    (.color (unpack 30 0x243208fc7a3b1288c421f0e86c32170a84c1e0d058240e03007ebe5ecf57a2f176ba)
    (.color (unpack 15 0x3cde4f070b7dbadc6db69aed66ab51a6d0)
    .stop))))
    (.split 19
    (.color (unpack 35 0x46e33188a44e1f0d85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f87bbd9eaf45eaf176ba)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d6ea73b85c0df6f375b8db6d365b0d76b355a8d369345a07b3d188c25f)
    (.color (unpack 27 0x229128843a190a8441a0902803f9f8fa7c3b1d0e672389b4d86b351a4ca64)
    (.color (unpack 18 0x245219047e3d1d8e44a231087431188b3c9e0ee5e)
    .stop))))
    (.split 18
    (.color (unpack 36 0x8dc6a33188bc56291387c3611078341609038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c05eaf176ba)
    (.color (unpack 31 0x3cde4f1783bddced763a9c2e06fb79badc6db69b2d86bb59aad469b49a2d03d9e8c461)
    (.color (unpack 28 0x45a29128843a190a8441a0902803f9f8fa7c3b1d4e873391c4da6c359a8d265)
    (.color (unpack 20 0x91486411f8f476391288c421d0c85c2a128c3c9e0ee5e)
    .stop))))
    (.split 22
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d1681ecf46230980be34)
    (.color (unpack 36 0x8f47637188843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f97c3ddecf57a2f176ba)
    (.color (unpack 28 0x44a210e8642a11068240a00fe7e3e9f0ec74399c8e26d361acd46934194c863)
    (.color (unpack 13 0x12290c823f1c89445188b451e4f077)
    .stop))))
    (.split 1
    (.split 290
    (.color (unpack 28 0x8bc5a2b1489be182c05faf578bb5d14854291409c4c251208c44211007c3c19)
    (.color (unpack 7 0x1a0ce4b2411c8c1d)
    (.color (unpack 6 0x1e6f278375b8da)
    .stop)))
    (.color (unpack 44 0x4622d14894421d0c854220d04813c9e0ec753a1cce471381bcdc6d361a8d0672e970b65a2c960a250279389a4c259289248)
    (.color (unpack 43 0x47235198c45e2d158a44dfefc7dbe1eec1602fd7abc2f15cac552a14ca447230a85228138984a241188842200f8783a19)
    (.color (unpack 35 0x486411f8f476371288c421f0e86c32170a84c220f0682c12070280c01fcfd7d3e5ecf57a2ed7477)
    (.color (unpack 10 0x1e6f278375b8da401fcfc6b)
    .stop)))))
    (.color (unpack 44 0x8dc6a33188bc5a2b1489c3e1b0883c1a0b038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c1602f578bb5d15cac53150a45027)
    (.color (unpack 42 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b40f46230980be34170b4582b)
    (.color (unpack 32 0x44a210e8642a11068240a00fe7e3e9f0f674399c8e270379b8da6c359a8d26833994c863)
    (.color (unpack 30 0x17e5a2c960aa5429144a04f27134984b251249047230984a241188842200f8783a19)
    (.color (unpack 28 0x91486411f8f476391288c421d0c85c2a13044622d14793c1dcec752f174b85b)
    .stop)))))))))))))))))))))))))))
    (.split 156
    (.split 28
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a0cf671e8c4613017c682c)
    (.color (unpack 28 0x90c823b1288c421f0e86c32170a84c220f0682c120701803f9fafa7cbd5e8ba)
    (.color (unpack 9 0x122462150481401fcfc6b)
    (.color (unpack 5 0x7d3e1ecca64)
    .stop))))
    (.split 63
    (.color (unpack 32 0x8dc6631158a44e1f0d8441e0d058240e0501803fdfcfd7e3edf4f97c3ddecf57a3017aba)
    (.color (unpack 31 0x3cde4f1783bddced763a9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9c7a)
    (.color (unpack 20 0x91486411f8f476391288c421d0c85c2a128c45a28f278)
    .stop)))
    (.split 66
    (.color (unpack 37 0x11b8d46631178b45629138440a00ff7f3f5f8fb7d3e5f0f77b3d5e8c1602fd7aba2b94c54291409c4c22)
    (.color (unpack 30 0x245219047e3d1d8e44a231087c3a1b0c85c2a130783416090380a31168a3c9e0ee5e)
    (.color (unpack 17 0xe16fb79badc6db69b0d76b355a8d369345a0ce)
    .stop)))
    (.split 62
    (.color (unpack 35 0x48a43208fc7a3b1c8dc66311288c421f0e86c32170a84c220f0682c12068c45a2912883c9e0ee5e)
    (.color (unpack 25 0xf3793c5e0ef76385c0df6f375b8db6d365b0d76b355a8d369345a0ce)
    (.color (unpack 25 0x11a8bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017aba)
    .stop)))
    (.split 60
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a130883c1a0b0481a31168a44a20f2783b9d8bc57)
    (.color (unpack 30 0x2371a8cc622f168ac522702803fdfcfd7e3edf4f97c3ddecf57a30580bf5eae85428)
    (.color (unpack 21 0xf3793c1dee17037dbcdd6e36db4d86bb59aad469b49a2d0)
    (.color (unpack 1 0x101)
    .stop))))
    (.split 69
    (.color (unpack 35 0x3cde4f1783bddced763add4e873b85c0df6f375b8db6d365b0d76b355a8d33e9f0f67a31184be34)
    (.color (unpack 30 0x237188a44e1f0d8441e0d058240e0501803fdfcfd7e3edf4f97c3ddecf57a3017aba)
    (.color (unpack 15 0x48a43208fc7a3b1288c421d0c85c2a128c)
    (.color (unpack 7 0x3a5ccd268b419ece)
    .stop))))
    (.split 102
    (.color (unpack 33 0x12290c823f1e8ec72371288c421f0e86c32170a84c220f0682c12070280c01fcfd461e4f05e)
    (.color (unpack 29 0x11a8cc622f168ac5226ff7e3edf4f87bbd9eaf460b017ebd5d15c5429140984419)
    (.color (unpack 28 0x793c1deec753a1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b419ece)
    (.color (unpack 1 0xf9)
    .stop))))
    (.split 68
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d2e873b99c2e06fb79badc6db69b2d86bb59aad469b49a2d067b38f46230980be34)
    (.color (unpack 30 0x2371887c36170a84c220f0682c12070280c01fefe7ebf1f6fa7cbe1eef67abd17aba)
    (.color (unpack 16 0x91486411f8f47625118843a188c45a28f278)
    (.color (unpack 7 0x225007f3e9f0f665)
    .stop))))
    (.split 67
    (.color (unpack 34 0x2371a8cc622f168ac52270881401fefe7ebf1f6fa7cbe1eef67abd182c05faf57457150a45022)
    (.color (unpack 30 0x1e6f278bc1deed763a9d0e770b81bede6eb71b6da6cb61aed66ab51a6d268b419ece)
    (.color (unpack 30 0x245219047e3d1d8e44a231087c3a1b0c85c2a130783416090380a31168a3c9e0ee5e)
    .stop)))
    (.split 61
    (.color (unpack 35 0x46e35198c45e2d158a44e1f0d8441e0d0581c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b017aba)
    (.color (unpack 34 0x1e6f278bc1deee76bb1d4e770b81bede6eb71b6da6cb61aed66ab51a6d268b419ece3d9e8c461)
    (.color (unpack 21 0x12290c823f1e8ec7225118843a190b85426088c3c9e0ee5e)
    (.color (unpack 8 0x45a29128843a18fa76)
    .stop))))
    (.split 27
    (.color (unpack 43 0x3cde4f1783bddced763add4e97439dcce17037dbcdd6e36db4d96c35dacd56a34da4d16833d9c7a31184c05f1a0b4582b)
    (.color (unpack 29 0x1219047a3b1288c421f0e86c32170a84c220f0682c120701803f9fafa7cbd5e8ba)
    (.color (unpack 24 0x44a1d0c854220d0481401fcfc7d3e1ece46d361acd46934194c863)
    (.color (unpack 4 0x91231168a)
    .stop))))
    (.split 15
    (.color (unpack 36 0x8dc6a33188bc5a2b1489c3e1b0883c1a0b0481c0a03007fbf9fafc7dbe9f2f87bbd9eaf4602f57457)
    (.color (unpack 26 0x1e6f278bc1deed76385c0df6f375b8db6d365b0d76b355a8d368b40f67a)
    (.color (unpack 20 0x91486411f8f476391288c421d0c85c2a128c3c9e0ee5e)
    (.color (unpack 19 0x22d14894421d0c854220d0481401fcfa763a9d0e672)
    .stop))))
    (.split 23
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea7439dc2e06fb79badc6db69b2d86bb59aad469b49a2d067b38f67a31184c05f)
    (.color (unpack 30 0x2371887c36170a84c220f0682c12070280c01fefe7ebf1f6fa7cbe1eef67abd17aba)
    (.color (unpack 19 0x22d14894421d0c854220d0481401fcfc7d3e1d8d665)
    (.color (unpack 15 0x48a43208fc7a3b1288c421d0c461e4f077)
    .stop))))
    (.split 24
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d2e873b99c2e06fb79badc6db69b2d86bb59aad469b49a2d067b38f46230980be34)
    (.color (unpack 36 0x90c823f1e8ec6e25118843e1d0d8642e15098441e0d058240e0501803fdfcfd7dbe9f2f77b3d5e8ba)
    (.color (unpack 21 0x894421d0c854220d0481401fcfc7d3e1ecda6c359a4ca64)
    (.color (unpack 5 0x1224622d1479)
    .stop))))
    (.split 10
    (.color (unpack 33 0x11c8dc6a33188bc5a2b1489c2205007fbf9fafc7dbe9f0f760b017ebd2f16cb4572b0a85228)
    (.color (unpack 27 0x489188b4522510874321508834120500793c1dcec753a1cce47136974b859)
    (.color (unpack 26 0x243208fc7a3b1288c421f0e86c32170a84c1e0d058240e02f97b3d5e8ba)
    (.color (unpack 18 0x1e6f2783bdc2e06fb79badc6db69aed66ab51a6d0)
    .stop))))
    (.split 26
    (.color (unpack 43 0x3cde4f1783bddced763add4e97439dcce17037dbcdd6e36db4d96c35dacd56a34da4d16833d9c7a31184c05f1a0b4582b)
    (.color (unpack 29 0x12290c823f1e8ec4a231087c3a1b0c85c2a130883c1a0b0481c0600fe7ebe5e88c)
    (.color (unpack 26 0x1168a44a210e8642a11068240a00fe7e3c9d8e873391c4da6c359a8d268)
    (.color (unpack 6 0xfa7c3d994c863)
    .stop))))
    (.split 5
    (.color (unpack 40 0x8e46e35198c45e2d158a44e11027fbf9f8fb7d3e1eef67ab0580bf5e95cac552a14ca42a148a04e26128904622)
    (.color (unpack 38 0x245214622d14894421d0c854220d04813c9e0ee763a9d0e672389c0de6d2f174b85b2d164b0512813c9c4a)
    (.color (unpack 25 0x1208fc7a3b1288c421f0e86c32170a84c1e0d058240e03007ebe5e8ba)
    (.color (unpack 8 0x79bc9e0dd6e36db4d4)
    .stop))))
    (.split 7
    (.color (unpack 38 0x2391b8d46631178b456291384409fefe7e3edf4f87bb0580bf5e978b65a2c15cac552a14c54291409c4c22)
    (.color (unpack 30 0x2448c45a29128843a190a8441a0902803c9e0ee763a9d0e672389c0de6d2e970b251)
    (.color (unpack 28 0x90c823f1e8ec4a231087c3a1b0c85c2a130783416090380c01faf97b3d5e8ba)
    (.color (unpack 15 0x3cde4f070b7dbadc6db69aed66ab51a6d0)
    .stop))))
    (.split 18
    (.color (unpack 34 0x2371a8cc622f158a44e1f0d8441e0d058240e0501803fdfcfd7e3edf4f97c3ddecf57a3017aba)
    (.color (unpack 32 0x79bc9e2f077bb9daec75385c0df6f375b8db6d365b0d76b355a8d369345a0ce3d9e8c461)
    (.color (unpack 28 0x45a29128843a190a8441a0902803f9f8fa7c3b1d4e873391c4da6c359a8d265)
    (.color (unpack 20 0x91486411f8f476391288c421d0c85c2a128c3c9e0ee5e)
    .stop))))
    (.split 19
    (.color (unpack 36 0x79bc9e2f077bb9daec75ba9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9c7b3d188c25f)
    (.color (unpack 33 0x11b8cc62291387c36170a84c220f0682c12070280c01fefe7ebf1f6fa7cbe1eef67abd17aba)
    (.color (unpack 27 0x229128843a190a8441a0902803f9f8fa7c3b1d0e672389b4d86b351a4ca64)
    (.color (unpack 18 0x245219047e3d1d8e44a231087431188b3c9e0ee5e)
    .stop))))
    (.split 22
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d2e873b85c0df6f375b8db6d365b0d76b355a8d369345a0cf671ecf46230980be34)
    (.color (unpack 34 0x23d1d8dc62210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e5f0f77b3d5e8ba)
    (.color (unpack 28 0x44a210e8642a11068240a00fe7e3e9f0ec74399c8e26d361acd46934194c863)
    (.color (unpack 13 0x12290c823f1c89445188b451e4f077)
    .stop))))
    (.split 1
    (.split 290
    (.color (unpack 26 0x22f168ac5226f860b017ebd5d14854291409c4c251208c44211007c3c19)
    (.color (unpack 7 0x1a0ce4b2411c8c1d)
    (.color (unpack 6 0x1e6f278375b8da)
    .stop)))
    (.color (unpack 44 0x4622d14894421d0c854220d04813c9e0ec753a1cce471381bcdc6d361a8d0672e970b65a2c960a250279389a4c259289248)
    (.color (unpack 42 0x2391a8cc622f168ac5226ff7e3edf0f760b017ebd2f15cac552a14ca447230a85228138984a241188842200f8783a19)
    (.color (unpack 34 0x243208fc7a3b1b89446210f87436190b8542611078341609038140600fe7ebe9f2f67abd17477)
    (.color (unpack 10 0x1e6f278375b8da401fcfc6b)
    .stop)))))
    (.color (unpack 44 0x79bc9e2f077bb9daec75ba9d2e873b99c2e06fb79badc6db69b2d86bb59aad469b49a2d067b38f46230980be34170b4582b)
    (.color (unpack 42 0x2371a8cc622f168ac52270f86c220f0682c0e0501803fdfcfd7e3edf4f97c3ddecf57a30580bd5d15cac53150a45027)
    (.color (unpack 32 0x44a210e8642a11068240a00fe7e3e9f0f674399c8e270379b8da6c359a8d26833994c863)
    (.color (unpack 30 0x17e5a2c960aa5429144a04f27134984b251249047230984a241188842200f8783a19)
    (.color (unpack 28 0x91486411f8f476391288c421d0c85c2a13044622d14793c1dcec752f174b85b)
    .stop)))))))))))))))))))))))))))
    (.split 157
    (.split 89
    (.color (unpack 28 0x78bb9daec75ba9d0d83e9f0f67a32990c66230980be34170b4582b0501c0a01)
    (.color (unpack 28 0x783bdd2e773395c6e17037dbcdd6e36db4d96bb59aad469b49a2d067b399acc)
    (.color (unpack 15 0x4260b0481c0600fe7ebe9f2f87bbd9eaf4)
    (.color (unpack 2 0x1e6f2)
    .stop))))
    (.split 79
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a1cee17037dbcdd6e36db4d96c35dacd56a34cfa7c3d9e8ca6230980be34170b4582b)
    (.color (unpack 20 0x87432170a84c1a0b0481c0600fe7ebe9f2f87bbd9eaf4)
    (.color (unpack 13 0xe973395c6d268b419ece66b300a01)
    (.color (unpack 1 0x111)
    .stop))))
    (.split 81
    (.color (unpack 33 0xf177bb9daec75ba9d2e873b99cae370379b2d8693459ece66b30c05f1a0b85a2c1581c0a01)
    (.color (unpack 21 0xf3793c1c2df6eb71b6da6bb59aad4699f4f87b3d194c461)
    (.color (unpack 20 0x8642e150983416090380c01fcfd7dbe9f2f87bbd9eaf4)
    (.color (unpack 1 0xd0)
    .stop))))
    (.split 77
    (.color (unpack 39 0x3c5deee76bb1d6ea74ba1cee672b8dc2e06fb79b6d96c35dacd56a34da4d16833d9ccd66180be34168b05601)
    (.color (unpack 25 0x10e86c32170a84c1e0d058240e0501803fdfcfd7dbe9f2f87bbd9eaf4)
    (.color (unpack 10 0x1e6f278375b8da3d9e8c461)
    (.color (unpack 2 0x22511)
    .stop))))
    (.split 119
    (.color (unpack 31 0x3c1deec75ba9d2e873b8dc2e06fb79badc6db69b2d86bb59aad469b49a2d067b399acc)
    (.color (unpack 20 0x7339486421f0f4782e168b056170b04c240f0501c0a01)
    (.color (unpack 20 0x79bc9e2ee769f4f87b3d1a4d06732990c66230980be34)
    (.color (unpack 5 0x1137fbe18019)
    .stop))))
    (.split 117
    (.color (unpack 34 0x1e6f278bc1deee76bb1d4e17037dbcdd6e36db4d96c35dacd56a34da4d1683399acc3d9e8c461)
    (.color (unpack 23 0x4622d158a44e110280c01fefe7ebf1f6fa7cbe1eef67abd182c0)
    (.color (unpack 21 0xeb74ba1cee672b8d9e602f8d05c2d160ac240f0501c0a01)
    .stop)))
    (.split 76
    (.color (unpack 39 0x3cde4f1783bddced763add4e873b85c0df6f375b8db6d365b0d76b355a8d33e9f0f67a31184c05f1a0b4582b)
    (.color (unpack 26 0x2210e86c32170a84c1e0d058240e0501803fdfcfd7dbe9f2f87bbd9eaf4)
    (.color (unpack 12 0x74b99cae369345a0cf673359801)
    (.color (unpack 3 0x4822511)
    .stop))))
    (.split 78
    (.color (unpack 38 0x1e2ef773b5d8eb753a5d0e773395c6e17037dbcd96c35dacd569b49a2d067b399acc2f8d05c2d160ac0a01)
    (.color (unpack 23 0x44e1b078341609038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c0)
    (.color (unpack 12 0x79bc9e0dd6e36db4d43d9e8c461)
    (.color (unpack 7 0x44a230e8642e1509)
    .stop))))
    (.split 72
    (.color (unpack 40 0x79bc9e2f077bb9daec75ba9d0e770b81bede6eb71b6da6cb61aed66ab51a67d3e1ecf46531184c05f1a0b4582b)
    (.color (unpack 25 0x11087c3a1b0c85c2a13078341609038140600fe7ebe9f2f87bbd9eaf4)
    (.color (unpack 12 0x74b99cae369345a0cf673359801)
    (.color (unpack 4 0x914822511)
    .stop))))
    (.split 121
    (.color (unpack 42 0x1e2f077bb9daec75ba9d2e873b99cae370b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b30c05f1a0b4582b)
    (.color (unpack 20 0x3311086421f8f87a3c1706830170b04c240f0501c0a01)
    (.color (unpack 13 0x1178b44df0f77b3d5e8c1600a04419)
    (.color (unpack 11 0x3cde47d3e1ecf4653218cc461)
    .stop))))
    (.split 139
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1c2e06fb75b8db6d361aed66ab51a6d03d9e8c86331184c05f1a0b4582b)
    (.color (unpack 20 0x2210c843f1f0f4782e0d86830170b04c240f0501c0a01)
    (.color (unpack 17 0x1178b44df0f77b3d5e8c1600a04c231107c3c19)
    (.color (unpack 12 0x73b99cae36f365a4d167b399acc)
    .stop))))
    (.split 110
    (.color (unpack 36 0x78bbddced763add4e97439dcce571b85c0df6f36db2d86bb59aad469b49a2d067b399acc1a0b05601)
    (.color (unpack 32 0x8dc6631178b456291387c36110783416070280c01fefe7ebf1f6fa7cbe1eef67abd182c0)
    (.color (unpack 11 0x4823b1288c421d0c85c2a1304)
    (.color (unpack 9 0xf3793c1badc6d1e8c461)
    .stop))))
    (.split 116
    (.color (unpack 42 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b30be34170b4582b)
    (.color (unpack 32 0x8dc6a33188bc5a2b1489c220f068140600ff7f3f5f8fb7d3e5f0f77b3d5e8c1600a85228)
    (.color (unpack 11 0x9846220f0683216098481e0a)
    (.color (unpack 5 0xe57181c0a01)
    .stop))))
    (.split 75
    (.color (unpack 37 0xf177bb9daec75ba9d2e873b99cae370b81bede6db65b0d76b355a8d369345a0cf67335985f1a0b05601)
    (.color (unpack 32 0x8f46e33188b456291387c36110783416070280c01fefe7ebf1f6fa7cbe1eef67abd182c0)
    (.color (unpack 13 0x12290c823b1288c421d0c85c2a1304)
    (.color (unpack 10 0x1e6f278375b8da3d9e8c461)
    .stop))))
    (.split 136
    (.color (unpack 46 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b30f46230980be34170b4582b)
    (.color (unpack 25 0x11a8bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b005026)
    (.color (unpack 16 0x1f0f478231107c3c1a0c8602e16098481e0a)
    (.color (unpack 5 0xe57181c0a01)
    .stop))))
    (.split 115
    (.color (unpack 41 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a0cf673359834170b4582b)
    (.color (unpack 34 0x2371a8cc622f168ac52270883c1a0b038140600ff7f3f5f8fb7d3e5f0f77b3d5e8c1600a85228)
    (.color (unpack 13 0x271308c441f0f0683216098481e0a)
    (.color (unpack 5 0xe57181c0a01)
    .stop))))
    (.split 138
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1c2e06fb75b8db6d361aed66ab51a6d03d9e8c66230980be34170b4582b)
    (.color (unpack 22 0x22f168ac5226ff7e3edf4f97c3ddecf57a30580281308c441e)
    (.color (unpack 20 0x2210c843f1f0f4781f0d86832180b8582612078280e05)
    (.color (unpack 13 0xe773395c6de6cb49a2cf673359801)
    .stop))))
    (.split 111
    (.color (unpack 32 0x78bbddced763add4e97439dcce571b81bcd96c349a2cf67335985f1a0b85a2c1581c0a01)
    (.color (unpack 24 0x9047637128843e1d0d8642e15098441e0d058240e0501803f9faf9)
    (.color (unpack 23 0x46a33188bc5a2b1489bfdf8fb7d3e1eef67abd182c0150a04419)
    (.color (unpack 15 0x3cde4f070b7dbadc6db69aed66ab51a6d0)
    .stop))))
    (.split 137
    (.color (unpack 46 0x1e6f278bc1deee76bb1d6ea74ba1cee670b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b30f46230980be34170b4582b)
    (.color (unpack 25 0x11a8bc5a2b1489c0a03007fbf9fafc7dbe9f2f87bbd9eaf460b005026)
    (.color (unpack 18 0x883e1e8f046220f878361a0c8602e16098481e0a)
    (.color (unpack 5 0xe57181c0a01)
    .stop))))
    (.split 118
    (.color (unpack 46 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd661ecf46230980be34170b4582b)
    (.color (unpack 30 0x2371a8cc622f168ac52270280c01fefe7ebf1f6fa7cbe1eef67abd182c0150a45026)
    (.color (unpack 13 0x3d1e08c441e0d0642e16098481e0a)
    (.color (unpack 6 0x1cce57181c0a01)
    .stop))))
    (.color (unpack 44 0x91486411f8f476371a8cc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f97bbd9eaf4461e0ae56)
    (.color (unpack 43 0x3c5e0ef773b5d8eb753a5d0e773395c6e17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd66180be34170b4582b)
    (.color (unpack 39 0x4722f168ac5226f860b00bc5d2e16cb4582a950a652281289247230a85228138984a241188842200f8783a19)
    (.color (unpack 31 0x3cde48743215088341205007f3f1f4f87b3d1c8e270369b0d66a349a0ce653218cc461)
    (.color (unpack 22 0xcc452210c843f1f0f4781c0d86830170b04c240f0501c0a01)
    .stop)))))))))))))))))))))))))
    (.split 160
    (.split 117
    (.color (unpack 34 0x1e6f278bc1deee76bb1d4e17037dbcdd6e36db4d96c35dacd56a34da4d1683399acc3d9e8c461)
    (.color (unpack 26 0x1d6e97439dcce57238d9ecb3017c682e168b05612078280e06028100200)
    (.color (unpack 17 0x1188b45629138440a03007fbf9fafc7dbe9f2f4)
    (.color (unpack 3 0x32992c8)
    .stop))))
    (.split 119
    (.split 227
    (.color (unpack 9 0xf3791f4f87b3d194c461)
    (.color (unpack 7 0x1a4d0673218c8617)
    (.color (unpack 2 0x226ff)
    .stop)))
    (.color (unpack 37 0xf3793c5e0ef76bb1d6ea7439dc2e06fb79badc6db69b2d86bb59aad469b49a2d067b399acc65b2992c8)
    (.color (unpack 24 0x74b99cae4210f87a3c1a0b85a2c1585c2612078280e06028100200)
    (.color (unpack 16 0x771f4f87b3d1a4d06732990c66230980be43)
    (.color (unpack 2 0x226ff)
    .stop)))))
    (.split 78
    (.color (unpack 38 0x1dced763add4e97439dcce57238dbcd96c35daad369345a0cf6733598cb65325905f170b4582b028100200)
    (.color (unpack 23 0x44e1d0d8642e150983c1a0b0481c0a03007fbf9fafc7dbe9f2f4)
    (.color (unpack 19 0x3cde4f1783bdc2e06fb75b8db6d359a87b3d188c234)
    (.color (unpack 2 0x22511)
    .stop))))
    (.split 121
    (.color (unpack 39 0x3cde4f1783bddced763add4e870b81bedd6e36db4d86bb59aad4699f4f87b3d194c86331184c05f1a0b4582b)
    (.color (unpack 22 0xcc44219087e3e1e8f05c1a0c05c2612078280e06028100200)
    (.color (unpack 19 0x3a5cee672b91c6de6cb49a2d067b399acc65b2992c8)
    (.color (unpack 6 0x22f1689bd05022)
    .stop))))
    (.split 139
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1c2e06fb75b8db6d361aed66ab51a6d03d9e8c86331184c05f1a0b4582b)
    (.color (unpack 22 0x8843210fc7c3d1e0b8361a0c05c2612078280e06028100200)
    (.color (unpack 17 0xe773395c8e36f365a4d167b399acc65b2992c8)
    (.color (unpack 10 0x22f1689bd05026118883e1e)
    .stop))))
    (.split 69
    (.color (unpack 35 0x3cde4f1783bddced763add4e873b85c0df6f375b8db6d365b0d76b355a8d33e9f0f67a31184be34)
    (.color (unpack 32 0x8fc7a3b1b8c452271087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f4)
    (.color (unpack 16 0x74b99cae471b49a2d067b399acc65b2992c8)
    (.color (unpack 6 0x245219044a228c)
    .stop))))
    (.split 75
    (.color (unpack 35 0x3b9daec75ba9d2e873b99cae471b79b2d86bb59aad369345a0cf6733598cb65325905f160ac0200)
    (.color (unpack 33 0x11e8ec6e33188b45629138843e1d0d85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f4)
    (.color (unpack 18 0x1e6f278bc1dee17037dbadc6db69a87b3d188c234)
    (.color (unpack 6 0x245219044a230c)
    .stop))))
    (.split 138
    (.color (unpack 38 0x1e6f278bc1deee76bb1d6ea74ba1c2e06fb75b8db6d361aed66ab51a6d03d9e8c66230980be34170b4582b)
    (.color (unpack 20 0x2210c843f1f0f4781f0d8683017098481e0a038180a04)
    (.color (unpack 19 0x39dcce57238dbcd9693459ece66b3196ca64b200200)
    (.color (unpack 16 0x8bc5a2b1489bfdf8fb7d3e5e8281308c441e)
    .stop))))
    (.split 118
    (.color (unpack 46 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd661ecf46230980be34170b4582b)
    (.color (unpack 24 0x8dc6a33188bc5a2b1489c0a03007fbf9fafc7dbe9f2f4150a45026)
    (.color (unpack 13 0xe672b91c6cb653259007028100200)
    (.color (unpack 12 0x1e8f046220f0682e130903c1406)
    .stop))))
    (.color (unpack 49 0xf3793c5e0ef773b5d8eb753a5d0e773385c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb65325907a31184c05f170b4582b)
    (.color (unpack 47 0x4722f168ac52265e2e970b65a2c960aa5429948a25027934984a249208e46220a85228138984a241188842200f8783a1c0d8683017)
    (.color (unpack 41 0x12290c823f1e8ec6e35198c44a231087c3a1b0c85c2a130883c1a0b0481c0a03007fbf9fafc7dbe9f2f4461e0ae56)
    (.color (unpack 35 0x225108743215088341205007f3f1f4f87b3a1cce471381bcdc6d361acd4693419ccc653218c863f)
    (.color (unpack 18 0x1cae4719087c3d1e0d02612078280e06028100200)
    .stop))))))))))))))
    (.split 166
    (.split 60
    (.color (unpack 34 0x245219047e3d1d8e44a231087c3a1b0c85c2a130883c1a0b0481a31168a44a20f2783b9d8bc57)
    (.color (unpack 27 0x3cde4f077b85c0df6f375b8db6d361aed66ab51a6d268b419acc64b218ac4)
    (.color (unpack 20 0x8dc6a33188bc5a2b148140600ff7f3f5f8fb7d3e45428)
    .stop)))
    (.split 66
    (.color (unpack 35 0x47e3d1d8e46e35198c45e2d158a43e1b0883c1a070280c01fefe7ebf1f6fa7c95ca62a148a04e26)
    (.color (unpack 25 0xe16fb79badc6db69b0d76b355a8d369345a0ce66b3196ca64b218ac4)
    (.color (unpack 20 0x91486411288c421d0c85c2a130582231168a3c9e0ee5e)
    (.color (unpack 2 0x1c4c7)
    .stop))))
    (.split 102
    (.color (unpack 36 0x763a9d0e773395c8e371381bede6eb6db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 33 0x11f8f476391b8d46631178b456290f86c220f0681c0a03007fbf9fafc7dbe8bc57150a45026)
    (.color (unpack 17 0x12290c8225118843a190b854260b047ca30f278)
    (.color (unpack 5 0xf2783bdc2dc)
    .stop))))
    (.split 112
    (.color (unpack 36 0x773b5d6ea74ba1cee672b91c6e26cb61a4d167b399acc65b2992c863b15882c1581c0c050200c0200)
    (.color (unpack 26 0x2391b8d46631178b456290f8441e05007fbf9fafc7dbe9f22a148a04c23)
    (.color (unpack 17 0xf077bb1c2e06fb79badc6db69aed66ab51a6d0)
    (.color (unpack 12 0x9043a1b0c85c2a130682c120701)
    .stop))))
    (.split 106
    (.color (unpack 39 0x4823f1e8ec72371a8cc622f158a44a210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e4ae2a)
    (.color (unpack 34 0x1d6ea74ba1cee672b91c6e26f36db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 12 0x8b14ca4291409c4c251208c401f)
    (.color (unpack 8 0xd84c24060200c0200)
    .stop))))
    (.split 67
    (.color (unpack 35 0x3b5d8ea7439dc8e371381bede6eb6db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 33 0x11f8f476391b8d46631178b456290f86c220f0682c0e0501803fdfcfd7e3edf4f92b8a85228)
    (.color (unpack 19 0x48a432089446210e8642e150982231168a3c9e0ee5e)
    (.color (unpack 7 0x3cde4f1783bdc2dc)
    .stop))))
    (.split 99
    (.color (unpack 42 0x23f1c8dc6a33188bc5a2b14813fdf8fb2f174b85b2d164b0572b154a853291288e2a148a04e261289046211007c3a1b)
    (.color (unpack 32 0x91486411e8ec4a231087c3a1b0c85c2a130883c1a0b0481c0600fe7ebe9f28c459e4f077)
    (.color (unpack 19 0x39dc8e371379b2d268b3d9ccd6632d94c96431d8ac4)
    (.color (unpack 1 0x8a)
    .stop))))
    (.split 109
    (.color (unpack 35 0x47e3b1c8dc6a33188bc56290f87436190b8542611078341609038140600ff7f3f5f8fb7d3e4ae2a)
    (.color (unpack 34 0x1d6ea74ba1cee672b91c6e26f36db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 17 0x116299485228138984a2411884401f0d8602612)
    (.color (unpack 8 0x501c0c050200c0200)
    .stop))))
    (.split 103
    (.color (unpack 33 0x11f8f476391b8d46631178b456290f8441e05007f3f5f8fb7d1dcbc57298a85228138984823)
    (.color (unpack 27 0x3a9d2e873b99cae471b89b2d8693459ece66b3196ca64b218ec56200c0200)
    (.color (unpack 19 0x48a432089446210e86c32170a84c1a0b0481c05fef9)
    (.color (unpack 17 0xf077bb1c2e06fb79badc6db69aed66ab51a6d0)
    .stop))))
    (.split 105
    (.color (unpack 40 0x91486411f8f476391b8d466311288c421f0e86c32170a84c220f0682c12070280c01fefe7ebf1f6fa7c96cae56)
    (.color (unpack 28 0x753a5d0e773395c8e371361aed569b49a2d067b399acc65b2992c863b158800)
    (.color (unpack 16 0x8bc5a2b143b978aa542994854291409c4c25)
    (.color (unpack 12 0x2389046211007c3a1b0c04c2403)
    .stop))))
    (.split 108
    (.color (unpack 39 0x4823f1e8ec72371a8cc622f158a4421f0e86c32170a84c220f0682c12070280c01fefe7ebf1f6fa7c95cac2a)
    (.color (unpack 33 0xeb753a5d0e773395c8e371379b4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 15 0x458a652238a45027130944823108803e1d)
    (.color (unpack 9 0x1b0c04c24060200c0200)
    .stop))))
    (.split 100
    (.color (unpack 40 0x91486411f8f476391b8cc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f94622cf278)
    (.color (unpack 37 0x11a8bc5a2a5d2e16cb4592c15cac552a14ca450251248e46150a45027130944823108803e1d0e06c3013)
    (.color (unpack 17 0xe672b91c6e2693399acc65b2992c863b158800)
    (.color (unpack 3 0x450ee5e)
    .stop))))
    (.split 111
    (.color (unpack 37 0xee76badd4e97439dcce57238dc4d96c349a2cf6733598cb653258ec51a0b85a2c1581c0c050200c0200)
    (.color (unpack 28 0x8ec6e35198c45e2d158a43e1b0883c1a0b038140600ff7f3f5f8fb7d3e45428)
    (.color (unpack 23 0x3cde4f1783bdd8e17037dbcdd6e36db4d76b355a8d368321885f)
    (.color (unpack 9 0x120894421d0c85c2a1304)
    .stop))))
    (.split 104
    (.color (unpack 39 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609038140600fe7ebf1f6fa7c9dcae56)
    (.color (unpack 30 0x1d6ea74ba1cee672b91c6e26cb61a4d167b399acc65b2992c863b1588060200c0200)
    (.color (unpack 21 0x1178b45628ff2f154a652150a45027130944823108803e1b)
    (.color (unpack 11 0x3bdbede6db69aed66ab51a6d0)
    .stop))))
    (.split 107
    (.color (unpack 43 0x486411f8f476391b8d46631178ac5225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f92d95cac2a)
    (.color (unpack 30 0x1d4e97439dcce57238dc4d86bb55a6d268b419ece66b3196ca64b218ec5620100200)
    (.color (unpack 16 0x239184823108803e1d0e06c3017098480c03)
    (.color (unpack 12 0x8b178b4552a14ca4291409c4c25)
    .stop))))
    (.split 126
    (.color (unpack 43 0x486411f8f476391b8d46631178ac5225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f92d95cac2a)
    (.color (unpack 30 0x1d4e97439dcce57238dc4d86bb55a6d268b419ece66b3196ca64b218ec5620100200)
    (.color (unpack 16 0x239184823108803e1d0e06c3017098480c03)
    (.color (unpack 13 0x1162f168aa542994894291409c4c25)
    .stop))))
    (.split 130
    (.color (unpack 38 0x23f1e8ec72371a8cc622f158a4421f0e86c32170a84c220f0682c12070280c01fefe7ebf1f6fa7c95cac2a)
    (.color (unpack 34 0x1d6ea74ba1cee672b91c6e26f36db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 17 0x1162a94ca447230a45027130944823108803e1d)
    (.color (unpack 15 0x7036180b84c240f0501c0c050200c0200)
    .stop))))
    (.split 127
    (.color (unpack 43 0x486411f8f476391b8d46631178ac5225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f92d95cac2a)
    (.color (unpack 30 0x1d4e97439dcce57238dc4d86bb55a6d268b419ece66b3196ca64b218ec5620100200)
    (.color (unpack 18 0x8e462209046211007c3a1c0d8602e130903c0c03)
    (.color (unpack 14 0x22c5e2d160aa542994894291409c4c25)
    .stop))))
    (.split 129
    (.color (unpack 39 0x4823f1e8ec72371a8cc622f158a4421f0e86c32170a84c220f0682c12070280c01fefe7ebf1f6fa7c95cac2a)
    (.color (unpack 34 0x1d6ea74ba1cee672b91c6e26f36db4d96c35dacd56a34da4d16833d9ccd6632d94c96431d8ac4)
    (.color (unpack 18 0x22c552a14ca447230a45027130944823108803e1d)
    (.color (unpack 15 0x7036180b84c240f0501c0c050200c0200)
    .stop))))
    (.split 128
    (.color (unpack 43 0x486411f8f476391b8d46631178ac5225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f92d95cac2a)
    (.color (unpack 30 0x1d4e97439dcce57238dc4d86bb55a6d268b419ece66b3196ca64b218ec5620100200)
    (.color (unpack 21 0x4923918882411884401f0e87036180b84c240f0501c0c03)
    (.color (unpack 14 0x22c5e2d160aa542994894291409c4c25)
    .stop))))
    (.split 101
    (.color (unpack 43 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e518793c16cae56)
    (.color (unpack 25 0x1178b45628772f174b85a2c960aa5429948a2502792854291409c4c25)
    (.color (unpack 22 0x1d2e672b91c6e269345a0cf6733598cb6532590c762b100800)
    (.color (unpack 19 0x1249047231104823108803e1d0e06c3017098480c03)
    .stop))))
    (.split 124
    (.color (unpack 43 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e518793c16cae56)
    (.color (unpack 25 0x1178b45628772f174b85a2c960aa5429948a2502792854291409c4c25)
    (.color (unpack 22 0x1d2e672b91c6e269345a0cf6733598cb6532590c762b100800)
    (.color (unpack 21 0x4c249208e46229104823108803e1d0e06c3017098480c03)
    .stop))))
    (.split 125
    (.color (unpack 43 0x48a43208fc7a3b1c8dc6a331889446210f87436190b8542611078341609038140600ff7f3f5f8fb7d3e518793c16cae56)
    (.color (unpack 25 0x1178b45628772f174b85a2c960aa5429948a2502792854291409c4c25)
    (.color (unpack 23 0x1309248239188a441e89046211007c3a1c0d8602e130903c0c03)
    (.color (unpack 22 0x1d2e672b91c6e269345a0cf6733598cb6532590c762b100800)
    .stop))))
    (.color (unpack 45 0x6e2e970b4592c154a85329144a04f27134984b25124904723114883f1f0f45228138984a2411884401f0e87036180b84c240f)
    (.color (unpack 40 0x8fc7a3b1c8dc6a33188bc5a2b14894421f0e86c2e15098441e0d058240e0501803fdfcfd7e3edf4f92d95cac2a)
    (.color (unpack 38 0x1dced75ba9d2e873b99cae471b89b2d8693459ece66b2d94c96431d8ac4170b4582b0501c0c050200c0200)
    (.color (unpack 28 0x79bc9e2f077bb1c2e06fb79badc6db69aed66ab51a6d0661ecf46230980be34)
    (.color (unpack 25 0x12290c82230c4622d14894421d0c854220cf2783b9d8ea74399c8e25e)
    .stop))))))))))))))))))))))))))))
    (.split 159
    (.split 39
    (.color (unpack 32 0x79bc9e2854220d0481401fcfc7d3e1ecf472369b0d66a349a0ce653218cc4613017c8434)
    (.color (unpack 32 0x773b5d8eb753a5d0e773395c6d96c349a2cf6733598cb65325902e168b05607030140801)
    (.color (unpack 16 0x783bdc2e06fb79badc6db69aed66ab51a6d0)
    (.color (unpack 9 0x12290446190b854260873)
    .stop))))
    (.split 36
    (.color (unpack 38 0x1e2ef773b5d8eb753a5d0e773395c6e06f365b0d76ab4da4d16833d9ccd6632d94c9640b85a2c158140801)
    (.color (unpack 31 0x3cde48743215088341205007f3f1f4f87b3d1c8da6c359a8d26833994c86331184c05f)
    (.color (unpack 14 0x24520894461d0c85c2a130682c120701)
    (.color (unpack 10 0x1e0e16fb75b8db6d359a834)
    .stop))))
    (.split 42
    (.color (unpack 35 0x3c1deec753a1cee672b8dc2e06fb79badc6db69b2d86bb59aad469b49a2d067b399acc65b2992c8)
    (.color (unpack 24 0x773add2663218cc4613017c86421e0d05c2d160ac1407030140801)
    (.color (unpack 22 0x2448743215088341205007f3f1d8e873391c4e06f369b0d66a)
    (.color (unpack 12 0x79bc9e2ed3e9f0f67a349a0ce65)
    .stop))))
    (.split 41
    (.color (unpack 36 0x783bddaec753a1cee672b8dc2e06fb79badc6db69b2d86bb59aad469b49a2d067b399acc65b2992c8)
    (.color (unpack 26 0x1e6f278a15088341205007f3f1f4f87b3d1c8e270369b0d66a349a0ce65)
    (.color (unpack 23 0x3b9d6e933190c66230980be43210d05c2d160ac1407030140801)
    (.color (unpack 11 0x48a41118642e1287431d8e873)
    .stop))))
    (.split 32
    (.color (unpack 41 0xf177bb9daec75ba9d2e873b99cae370b81bede6db65b0d76b355a8d369345a0cf6733598cb65325902e168b05601)
    (.color (unpack 30 0x1e6f243a190a8441a0902803f9f8fa7c3d9e8e46d361acd46934194c86331184c05f)
    (.color (unpack 21 0x12290c8225118843a1b0c85c2a130783416090380c01faf9)
    (.color (unpack 5 0xf06eb71b434)
    .stop))))
    (.split 38
    (.color (unpack 34 0x1dced763add4e97439dcce571b65b0d268b3d9ccd6632d94c964180be2e168b05607030140801)
    (.color (unpack 32 0x43a190a8441a0902803f9f8fa7c3d9e8e672389c0da6c359a8d26833998ca6431988c242)
    (.color (unpack 20 0x79bc9e2f077b85c0df6f375b8db6d35dacd56a34da034)
    (.color (unpack 17 0x1229044a230e8642e150982c11168a44a20ec74)
    .stop))))
    (.split 279
    (.color (unpack 39 0x3cde4f1783bddced763a9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd6632d94c9641e8c461)
    (.color (unpack 28 0x9122d14894421d0c854220d0481401fcfc793b1d0e672389c0de6e369b0d66a)
    (.color (unpack 25 0xeb74ba1cce571980be421f0f47834170b4582b0903c1407030140801)
    (.color (unpack 11 0x1f4f87b349a0ce6632990c643)
    .stop))))
    (.split 277
    (.split 123
    (.color (unpack 7 0x399cae365b2992c8)
    (.color (unpack 6 0x963d0903c0c04)
    (.color (unpack 4 0x91228ec75)
    .stop)))
    (.color (unpack 39 0x3cde4f1783bddced763a9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd6632d94c9641e8c461)
    (.color (unpack 27 0x48914894421d0c854220d0481401fcfc763a9d0e672389c0de6e369b0d66a)
    (.color (unpack 25 0xeb74ba1cce571980be421f0f47834170b4582b0903c1407030140801)
    (.color (unpack 12 0x3e9f0d26833998ca643192c863f)
    .stop)))))
    (.split 31
    (.color (unpack 43 0x3c5deee76bb1d6ea74ba1cee672b8dc2e06fb79b6d96c35dacd56a34da4d16833d9ccd6632d94c964180be2e168b05601)
    (.color (unpack 26 0x114894421d0c854220d0481401fcfc7d3e1cce471369b0d66a349a0ca64)
    (.color (unpack 25 0x12290c823b1288c421f0e86c32170a84c1e0d058240e03007ebe5188b)
    (.color (unpack 12 0x79bc9e0dd6e368f67a31988c234)
    .stop))))
    (.split 35
    (.color (unpack 40 0x78bbddced763add4e97439dcce571b81bcd96c35daad369345a0cf6733598cb6532590602f8b85a2c158140801)
    (.color (unpack 30 0x1128843a190a8441a0902803f9f8fa7c3b1d0e672389c0da6c359a8d26833994c863)
    (.color (unpack 20 0x91486411288c421d0d8642e150983416090380a31168a)
    (.color (unpack 16 0x79bc9e0e16fb75b8db6d359a87b3d188c234)
    .stop))))
    (.split 276
    (.split 97
    (.color (unpack 7 0x4891489441d8ea6e)
    (.color (unpack 4 0x718f42612)
    (.color (unpack 2 0x9645)
    .stop)))
    (.split 98
    (.color (unpack 7 0x4891489441d8ea6e)
    (.color (unpack 5 0xe5718f42612)
    (.color (unpack 2 0x9645)
    .stop)))
    (.split 52
    (.color (unpack 12 0x91229128843a18ec753a1ccde6e)
    (.color (unpack 2 0x9645)
    (.color (unpack 1 0xc8)
    .stop)))
    (.split 122
    (.color (unpack 7 0x4891489441d8ea6e)
    (.color (unpack 6 0x1c63d098481e06)
    (.color (unpack 3 0x12c8a3f)
    .stop)))
    (.split 123
    (.color (unpack 9 0xe672b8d96ca64b200c04)
    (.color (unpack 6 0x96451e84c240f)
    (.color (unpack 4 0x91228ec75)
    .stop)))
    (.split 242
    (.color (unpack 13 0xe31f0f478130903c1407030140801)
    (.color (unpack 10 0x2448a44a20ec753a1ccde6e)
    (.color (unpack 5 0x6625914863f)
    .stop)))
    (.split 243
    (.color (unpack 14 0x1cae31f0f478130903c1407030140801)
    (.color (unpack 10 0x2448a44a20ec753a1ccde6e)
    (.color (unpack 4 0x25914863f)
    .stop)))
    (.color (unpack 41 0xf1783bddced763add4e97439dcce571b85c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb65325905f)
    (.color (unpack 27 0x48914894421d0c854220d0481401fcfc763a9d0e672389c0de6e369b0d66a)
    (.color (unpack 23 0x198c6602290c843f1f0f4782e168b056130903c1407030140801)
    (.color (unpack 8 0x3e9f0d26833994c84b)
    .stop)))))))))))
    (.split 30
    (.color (unpack 43 0x3c5deee76bb1d6ea74ba1cee672b8dc2e06fb79b6d96c35dacd56a34da4d16833d9ccd6632d94c964180be2e168b05601)
    (.color (unpack 30 0x1128843a190a8441a0902803f9f8fa7c3b1d0e672389c0da6c359a8d26833994c863)
    (.color (unpack 25 0x12290c823b1288c421f0e86c32170a84c1e0d058240e03007ea31168a)
    (.color (unpack 11 0x3cde4f06eb71b47b3d188c234)
    .stop))))
    (.split 40
    (.color (unpack 34 0x1dced763add4e97439dcce571b65b0d268b3d9ccd65b2992c83017c5c2d160ac1407030140801)
    (.color (unpack 32 0x42a11068240a00fe7e3e9f0f67a391c4e06f369b0d66a349a0ce6632990c6623090c843c)
    (.color (unpack 23 0x48a432089446210e8642e150982231168a44a210e863c9d8e873)
    (.color (unpack 21 0xf3793c5e0ef70b81bede6eb71b6da6bb59aad469b419834)
    .stop))))
    (.split 278
    (.split 123
    (.color (unpack 12 0x91486411186231168a3c9e0ec75)
    (.color (unpack 7 0x399cae365b2992c8)
    (.color (unpack 5 0x4b1e83c0c04)
    .stop)))
    (.color (unpack 39 0x3cde4f1783bddced763a9cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd6632d94c9641e8c461)
    (.color (unpack 24 0x75ba5d0e672b8cc05f210f87a3c1a0b85a2c1583c1407030140801)
    (.color (unpack 23 0x48a432088c31188b4522510874321508833c9e0ec753a1cce471)
    (.color (unpack 23 0x20902803f9f8fa7c381bcdc6d361acd4693419ccc653218c9643)
    .stop)))))
    (.split 275
    (.split 97
    (.color (unpack 15 0x48a432089445188b4522510793c1dcec75)
    (.color (unpack 4 0x718f42612)
    (.color (unpack 4 0x371389645)
    .stop)))
    (.split 98
    (.color (unpack 15 0x48a432089445188b4522510793c1dcec75)
    (.color (unpack 5 0xe5718f42612)
    (.color (unpack 4 0x371389645)
    .stop)))
    (.split 52
    (.color (unpack 18 0x1168a44a210e863c9e0ee763a9d0e66f371389645)
    (.color (unpack 6 0x245219044a228c)
    (.color (unpack 1 0xc8)
    .stop)))
    (.split 122
    (.color (unpack 10 0x112883b9d8ea6e2712c8a3f)
    (.color (unpack 10 0x245219044a228c45a28f278)
    (.color (unpack 6 0x1c63d098481e06)
    .stop)))
    (.split 123
    (.color (unpack 13 0x12290c8225114622d14793c1dcec75)
    (.color (unpack 9 0xe672b8d96ca64b200c04)
    (.color (unpack 7 0x13896451e84c240f)
    .stop)))
    (.split 242
    (.color (unpack 17 0x12290c8225114622d1489441e4f0773b1d4e873)
    (.color (unpack 13 0xe31f0f478130903c1407030140801)
    (.color (unpack 8 0x379b8cc4e25914863f)
    .stop)))
    (.split 243
    (.color (unpack 17 0x12290c8225114622d1489441e4f0773b1d4e873)
    (.color (unpack 14 0x1cae31f0f478130903c1407030140801)
    (.color (unpack 7 0x1bcdc4e25914863f)
    .stop)))
    (.color (unpack 41 0xf1783bddced763add4e97439dcce571b85c0df6f375b8db6d365b0d76b355a8d369345a0cf6733598cb65325905f)
    (.color (unpack 26 0x245219044a228c45a29128843a190a8441a08f2783b9d8ea74399c8e26d)
    (.color (unpack 23 0x198c6602290c843f1f0f4782e168b056130903c1407030140801)
    (.color (unpack 19 0x205007f3f1f4f870379b8d86b351a4d067329909c4b)
    .stop)))))))))))
    (.split 34
    (.color (unpack 37 0xf177bb9daec75ba9d2e873b99cae370379b2d8693459ece66b3196ca64b20c05f170b4582b038140801)
    (.color (unpack 34 0x1128843a190a8441a0902803f9f8fa7c3b1d0e672389c0de6d361acd4693419ccc653218c8642)
    (.color (unpack 26 0x245219047a3b1288c421f0e86c32170a84c1e0d058240e028c45a28f278)
    (.color (unpack 20 0x79bc9e0e16fb75b8db6d35dacd56a34da07b3d188c234)
    .stop))))
    (.split 248
    (.split 97
    (.color (unpack 15 0x48a43208fc4a228c45a2912883c9e0ee76)
    (.color (unpack 14 0xea6e2c9449e4e269309648229102e16)
    (.color (unpack 4 0x718f42612)
    .stop)))
    (.split 52
    (.color (unpack 19 0x48a43208fc4a228c45a29128843a18f2783b9d8e873)
    (.color (unpack 14 0xea6f37164a24f27134984b241148816)
    (.color (unpack 1 0xc8)
    .stop)))
    (.split 98
    (.color (unpack 15 0x48a43208fc4a228c45a2912883c9e0ee76)
    (.color (unpack 14 0xea6e2c9449e4e269309648229102e16)
    (.color (unpack 5 0xe5718f42612)
    .stop)))
    (.split 101
    (.color (unpack 16 0x74b99cae369345a0cf6733598cb653259004)
    (.color (unpack 12 0x91486411f8944518793c1dcb251)
    (.color (unpack 8 0x2792088170b04c2406)
    .stop)))
    (.split 122
    (.color (unpack 18 0x245219047e25114622d1489441e4f0773b1d4b251)
    (.color (unpack 12 0x3713c9c4d2612c9045220fc2e16)
    (.color (unpack 6 0x1c63d098481e06)
    .stop)))
    (.split 124
    (.color (unpack 16 0x74b99cae369345a0cf6733598cb653259004)
    (.color (unpack 12 0x91486411f8944518793c1dcb251)
    (.color (unpack 10 0x9e4c2411488170b04c2406)
    .stop)))
    (.split 123
    (.color (unpack 16 0x91486411f89445188b451e4f0773b1d4b251)
    (.color (unpack 14 0x9e4e269309648229107a170b04c240f)
    (.color (unpack 9 0xe672b8d96ca64b200c04)
    .stop)))
    (.split 125
    (.color (unpack 16 0x74b99cae369345a0cf6733598cb653259004)
    (.color (unpack 12 0x91486411f8944518793c1dcb251)
    (.color (unpack 12 0x279309045220f42e16098481e06)
    .stop)))
    (.split 242
    (.color (unpack 20 0x91486411f89445188b4522510793c1dcec753a1ccb251)
    (.color (unpack 15 0x1bcdc66279389a4c259208a44218fc2e16)
    (.color (unpack 13 0xe31f0f478130903c1407030140801)
    .stop)))
    (.split 243
    (.color (unpack 20 0x91486411f89445188b4522510793c1dcec753a1ccb251)
    (.color (unpack 14 0x1cae31f0f478130903c1407030140801)
    (.color (unpack 14 0xde6e279389a4c259208a44218fc2e16)
    .stop)))
    (.color (unpack 42 0x1e2f077bb9daec75ba9d2e873b99cae370b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b3196ca64b20c05f)
    (.color (unpack 27 0x48a43208fc4a228c45a29128843a190a84419e4f0773b1d4e873391c4b251)
    (.color (unpack 24 0x331148843210fc7c3d1e0b85a2c1585c2c130903c1407030140801)
    (.color (unpack 23 0x20902803f9f8e06f371b4d86b351a4d0673218c9e4e269309648)
    .stop))))))))))))))
    (.color (unpack 46 0x1e2f077bb9daec75ba9d2e873b99cae370b81bede6eb71b6da6cb61aed66ab51a6d268b419ece66b3196ca64b20c05f170b4582b)
    (.color (unpack 44 0x91486411f8f476371a8cc6225118843e1d0d8642e15098441e0d058240e0501803fdfcfd7e3edf4f97bbd9eaf4461e0ae56)
    (.color (unpack 41 0x11c45a29128843a18f2773b1d4e873379b8bc5d2e16cb4592c154a85329144a04f27134984b25124904723094421d)
    (.color (unpack 30 0x1e6f242a11068240a00fe7e3e9f0f67a391c4e06d361acd4693419cca6431988c234)
    (.color (unpack 24 0x331148843210fc7c3d1e070361a0c05c2c130903c1407030140801)
    .stop))))))))))))))))))))))
    (.color (unpack 46 0x1e6f278bc1deee76bb1d6ea74ba1cee17037dbcdd6e36db4d96c35dacd56a34da4d16833d9ccd661ecf46230980be34170b4582b)
    (.color (unpack 42 0x245219047e3d1d8e46e35198c44a231087c3a1b0c85c2a130883c1a0b0481c0a03007f3f5188b451e4f0772f16cae56)
    (.color (unpack 41 0xb52e970b4592c154a85329144a04f261289248239188a441f0f478211007c3a1c0d86832180b8582a1409848220f)
    (.color (unpack 40 0x44a210e8642a11068240a00fe7e3e9f0ec753a1cce471381bcdc6d361acd4693419ccc653218c9c4d2590c843f)
    (.color (unpack 38 0x22f168ac5226ff7e3edf4f97c3ddecf57a30580bf5f2f578bb5d2e570b75b2d054291409c4c251208c441e)
    (.color (unpack 35 0x399cae471b8996ca64b218ec662b1186c250a592a9449a49229047a391a0a038180a04018080200)
    .stop)))))))))))))))))))))))))))))))))))))))))))))))))))))))

private theorem checked : accepts graph witness (2^graph.length-1) 6 = true :=
  by decide +kernel

theorem capacity {α : Type} {P : Finset α} {f : α → ℕ} (r : Realizes graph f P)
    (e : Eligible f P (2^graph.length-1)) : P.card ≤ 6 :=
  bound r e witness checked

end EpsNets3D.Transversals.GreedyCap.Single
