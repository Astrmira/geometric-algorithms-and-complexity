module

public import EpsNetsAnalysis.Transversals.Remaining.RegionGraph
public import EpsNetsAnalysis.Transversals.Remaining.OneGraph

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap.Single
set_option maxRecDepth 32000
set_option exponentiation.threshold 512
set_option maxHeartbeats 24000000

-- 树中记录切分轴、切点和叶子上的可选长度界。四个初始面的覆盖由通用引理保证。
private def cuts : Scheme := ((.cut 1 0
   (.cut 1 (-16)
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 2 (-24)
   (.cut 1 (-24)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-24)
   (.cut 1 (-28)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-20)
   (.cut 1 (-20)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-20)
   (.finish 0)
   (.finish 0)))))
   (.cut 2 (-8)
   (.cut 1 (-24)
   (.finish 0)
   (.cut 2 (-12)
   (.cut 1 (-20)
   (.finish 0)
   (.cut 2 (-14)
   (.finish 0)
   (.cut 1 (-18)
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-20)
   (.finish 0)
   (.cut 2 (-10)
   (.finish 0)
   (.finish 0)))))
   (.cut 1 (-24)
   (.cut 2 (-4)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-4)
   (.finish 0)
   (.finish 0)))))
   (.cut 2 16
   (.cut 2 8
   (.cut 1 (-24)
   (.cut 2 4
   (.finish 0)
   (.finish 0))
   (.cut 1 (-20)
   (.finish 0)
   (.cut 2 4
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-24)
   (.finish 0)
   (.cut 2 12
   (.cut 1 (-20)
   (.finish 0)
   (.cut 1 (-18)
   (.finish 0)
   (.cut 2 10
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-20)
   (.cut 1 (-22)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-18)
   (.finish 0)
   (.finish 0))))))
   (.cut 2 24
   (.cut 1 (-24)
   (.finish 0)
   (.cut 2 20
   (.cut 1 (-20)
   (.finish 0)
   (.cut 1 (-18)
   (.finish 0)
   (.finish 0)))
   (.cut 1 (-20)
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-24)
   (.finish 0)
   (.cut 2 28
   (.finish 0)
   (.finish 0))))))
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 (-8)
   (.cut 2 (-24)
   (.cut 1 (-12)
   (.finish 0)
   (.cut 2 (-28)
   (.finish 0)
   (.cut 2 (-26)
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-12)
   (.cut 2 (-20)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-20)
   (.cut 1 (-10)
   (.finish 0)
   (.finish 0))
   (.finish 0))))
   (.cut 2 (-24)
   (.finish 0)
   (.cut 2 (-20)
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0)))))
   (.cut 1 (-8)
   (.cut 2 (-8)
   (.cut 1 (-12)
   (.cut 2 (-12)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-12)
   (.finish 0)
   (.finish 0)))
   (.cut 1 (-12)
   (.finish 0)
   (.cut 2 (-4)
   (.finish 0)
   (.finish 0))))
   (.cut 2 (-8)
   (.cut 2 (-12)
   (.finish 0)
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0)))
   (.finish 0))))
   (.cut 2 16
   (.cut 1 (-8)
   (.cut 2 8
   (.cut 1 (-12)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-12)
   (.cut 2 12
   (.finish 0)
   (.finish 0))
   (.cut 2 12
   (.finish 0)
   (.cut 2 14
   (.finish 0)
   (.finish 0)))))
   (.cut 2 8
   (.finish 0)
   (.cut 2 12
   (.cut 1 (-4)
   (.cut 1 (-6)
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 1 (-4)
   (.cut 2 14
   (.finish 0)
   (.finish 0))
   (.finish 0)))))
   (.cut 1 (-8)
   (.cut 2 24
   (.cut 1 (-12)
   (.cut 2 20
   (.finish 0)
   (.finish 0))
   (.cut 2 20
   (.finish 0)
   (.cut 2 22
   (.finish 0)
   (.finish 0))))
   (.finish 0))
   (.cut 2 24
   (.cut 2 20
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-4)
   (.cut 2 22
   (.finish 0)
   (.finish 0))
   (.cut 1 (-2)
   (.finish 0)
   (.finish 0))))
   (.finish 0))))))
   (.cut 1 16
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 8
   (.cut 2 (-24)
   (.finish 0)
   (.finish 0))
   (.cut 1 12
   (.finish 0)
   (.finish 0)))
   (.cut 2 (-8)
   (.cut 1 8
   (.finish 0)
   (.cut 1 12
   (.finish 0)
   (.finish 0)))
   (.cut 1 8
   (.cut 1 4
   (.finish 0)
   (.finish 0))
   (.cut 1 12
   (.finish 0)
   (.cut 1 14
   (.cut 2 (-4)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-4)
   (.finish 0)
   (.cut 2 (-2)
   (.finish 0)
   (.finish 0))))))))
   (.cut 2 16
   (.cut 2 8
   (.cut 1 8
   (.cut 1 4
   (.finish 0)
   (.finish 0))
   (.cut 2 4
   (.cut 1 12
   (.finish 0)
   (.cut 1 14
   (.finish 0)
   (.finish 0)))
   (.cut 2 6
   (.finish 0)
   (.finish 0))))
   (.cut 1 8
   (.finish 0)
   (.finish 0)))
   (.cut 1 8
   (.finish 0)
   (.cut 1 12
   (.finish 0)
   (.finish 0)))))
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 24
   (.cut 1 20
   (.cut 2 (-24)
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.finish 0))
   (.cut 1 24
   (.cut 1 20
   (.cut 2 (-8)
   (.cut 1 18
   (.finish 0)
   (.cut 1 19
   (.finish 0)
   (.finish 0)))
   (.cut 2 (-4)
   (.cut 1 18
   (.cut 1 17
   (.finish 0)
   (.finish 0))
   (.cut 1 19
   (.finish 0)
   (.finish 0)))
   (.cut 1 18
   (.finish 0)
   (.cut 1 19
   (.finish 0)
   (.finish 0)))))
   (.finish 0))
   (.finish 0)))
   (.cut 2 16
   (.cut 1 24
   (.cut 1 20
   (.cut 2 8
   (.cut 2 4
   (.cut 1 18
   (.cut 1 17
   (.finish 0)
   (.finish 0))
   (.cut 1 19
   (.finish 0)
   (.finish 0)))
   (.cut 1 18
   (.finish 0)
   (.cut 1 19
   (.finish 0)
   (.finish 0))))
   (.cut 1 18
   (.finish 0)
   (.cut 1 19
   (.finish 0)
   (.finish 0))))
   (.finish 0))
   (.finish 0))
   (.cut 1 24
   (.cut 1 20
   (.cut 2 24
   (.cut 2 20
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.finish 0))
   (.finish 0)))))),
  (.cut 2 0
   (.cut 2 (-16)
   (.cut 0 16
   (.cut 2 (-24)
   (.cut 0 8
   (.cut 0 4
   (.cut 2 (-28)
   (.finish 0)
   (.finish 0))
   (.cut 2 (-28)
   (.finish 0)
   (.finish 0)))
   (.finish 0))
   (.cut 0 8
   (.cut 2 (-20)
   (.finish 0)
   (.finish 0))
   (.finish 0)))
   (.cut 2 (-24)
   (.finish 0)
   (.finish 0)))
   (.cut 0 16
   (.cut 2 (-8)
   (.cut 2 (-12)
   (.finish 0)
   (.cut 0 8
   (.cut 2 (-10)
   (.finish 0)
   (.cut 2 (-9)
   (.finish 0)
   (.finish 0)))
   (.finish 0)))
   (.cut 2 (-4)
   (.cut 0 8
   (.cut 2 (-6)
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 2 (-2)
   (.finish 0)
   (.finish 0))))
   (.cut 2 (-8)
   (.cut 0 24
   (.finish 0)
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.cut 2 (-4)
   (.finish 0)
   (.finish 0))))))
   (.cut 2 16
   (.cut 0 16
   (.cut 2 8
   (.cut 2 4
   (.finish 0)
   (.cut 0 8
   (.cut 0 4
   (.cut 2 6
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.finish 0)))
   (.cut 2 12
   (.cut 2 10
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 8
   (.finish 0)
   (.cut 0 12
   (.finish 0)
   (.finish 0))))
   (.finish 0)))
   (.cut 2 8
   (.cut 0 24
   (.finish 0)
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0))))
   (.cut 0 16
   (.cut 2 24
   (.cut 0 8
   (.finish 0)
   (.finish 0))
   (.cut 2 28
   (.cut 0 8
   (.finish 0)
   (.finish 0))
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.cut 0 6
   (.finish 0)
   (.finish 0)))
   (.finish 0))))
   (.cut 2 24
   (.cut 0 24
   (.finish 0)
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0)))))),
  (.cut 0 16
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 0 8
   (.cut 1 (-28)
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.cut 0 4
   (.finish 0)
   (.finish 0)))
   (.cut 1 (-28)
   (.finish 0)
   (.finish 0)))
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.cut 0 12
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-8)
   (.cut 1 (-12)
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.cut 0 12
   (.finish 0)
   (.finish 0)))
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.finish 0)))
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0)))
   (.finish 0))
   (.cut 0 12
   (.finish 0)
   (.finish 0)))))
   (.cut 1 16
   (.cut 0 8
   (.cut 1 8
   (.cut 0 4
   (.cut 1 4
   (.finish 0)
   (.cut 0 2
   (.finish 0)
   (.finish 0)))
   (.cut 1 4
   (.finish 0)
   (.cut 0 6
   (.finish 0)
   (.finish 0))))
   (.cut 0 4
   (.finish 0)
   (.finish 0)))
   (.cut 1 8
   (.cut 1 4
   (.finish 0)
   (.cut 0 12
   (.finish 0)
   (.finish 0)))
   (.cut 0 12
   (.cut 0 10
   (.finish 0)
   (.cut 0 11
   (.finish 0)
   (.finish 0)))
   (.cut 1 12
   (.finish 0)
   (.finish 0)))))
   (.cut 0 8
   (.finish 0)
   (.finish 0))))
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 0 24
   (.cut 1 (-24)
   (.finish 0)
   (.finish 0))
   (.cut 1 (-24)
   (.finish 0)
   (.cut 1 (-20)
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-8)
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0))))
   (.cut 1 16
   (.cut 1 8
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 24
   (.cut 1 12
   (.finish 0)
   (.finish 0))
   (.finish 0)))
   (.cut 1 24
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.cut 1 20
   (.finish 0)
   (.finish 0)))
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0)))))),
  (.cut 0 16
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.finish 0)
   (.finish 0))
   (.cut 0 6
   (.finish 0)
   (.finish 0)))
   (.finish 0))
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.cut 0 12
   (.finish 0)
   (.finish 0))))
   (.cut 1 (-8)
   (.cut 1 (-12)
   (.cut 0 8
   (.cut 0 4
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 8
   (.cut 1 (-10)
   (.finish 0)
   (.finish 0))
   (.finish 0)))
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.cut 1 (-4)
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.finish 0))
   (.cut 0 12
   (.finish 0)
   (.finish 0)))))
   (.cut 1 16
   (.cut 0 8
   (.cut 1 8
   (.cut 0 4
   (.cut 1 4
   (.finish 0)
   (.cut 0 2
   (.finish 0)
   (.finish 0)))
   (.cut 1 4
   (.finish 0)
   (.cut 1 6
   (.finish 0)
   (.finish 0))))
   (.cut 0 4
   (.finish 0)
   (.finish 0)))
   (.cut 1 8
   (.cut 0 12
   (.cut 1 4
   (.finish 0)
   (.finish 0))
   (.cut 1 4
   (.finish 0)
   (.finish 0)))
   (.cut 0 12
   (.cut 1 12
   (.cut 0 10
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 1 12
   (.finish 0)
   (.finish 0)))))
   (.cut 0 8
   (.finish 0)
   (.finish 0))))
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 0 24
   (.cut 1 (-24)
   (.finish 0)
   (.cut 0 20
   (.finish 0)
   (.finish 0)))
   (.cut 1 (-24)
   (.finish 0)
   (.finish 0)))
   (.cut 1 (-8)
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0))))
   (.cut 1 16
   (.cut 1 8
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.finish 0))
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0)))
   (.cut 1 24
   (.cut 0 24
   (.cut 0 20
   (.finish 0)
   (.cut 0 22
   (.finish 0)
   (.finish 0)))
   (.finish 0))
   (.cut 0 24
   (.finish 0)
   (.finish 0)))))))

-- 逐行核对格子的角点、参数区间、图编号和邻居。允许多保留相容边。

private def batch36 : List Entry := [
  (288,0x480000010fffffffffffffe3ffffffffffe003fc01dfff80041bfffffffbffffffffff,⟨[(16,8,32),(16,16,32),(24,8,32),(24,16,32)],29856,48000⟩),
  (289,0x480000010fffffffffffffe3ffffffffffe001fc000bff8000087ffffff90dffffffff,⟨[(24,8,32),(24,16,32),(32,8,32),(32,16,32)],37856,64000⟩),
  (290,0xf80000010fffffffffffffffffffffffffe0003c0003ff800409ffffffffffffffffff,⟨[(24,16,32),(24,24,32),(32,16,32),(32,24,32)],51712,64000⟩)]
private def group36 : List Entry := batch36 ++ []
private theorem cross36 : cross batch36 group36 = true := by decide +kernel
private theorem ok36 : Sound group36 :=
  combine (rows := batch36) (cols := []) cross36 empty

private def batch35 : List Entry := [
  (280,0xffffffffffffc000e5fffffffe0fffc7fffff8000083ffffff80000dfffff,⟨[(16,-16,32),(16,-8,32),(20,-16,32),(20,-8,32)],0,40000⟩),
  (281,0xffffffffffffc000e5fffffffe0fffc5fffff8000080ffffff800000fffff,⟨[(20,-16,32),(20,-8,32),(24,-16,32),(24,-8,32)],0,48000⟩),
  (282,0xffffffffffffc00467fffffffe3fffc5fbfff8000000f7ffff8000007ffff,⟨[(24,-16,32),(24,-8,32),(32,-16,32),(32,-8,32)],0,64000⟩),
  (283,0xffffffffffffc01ffffffffffe0fffc5fffff8000083ffffff80003ffffff,⟨[(16,-8,32),(16,0,32),(24,-8,32),(24,0,32)],0,48000⟩),
  (284,0x1ffffffffffffc05dfffffffffe03ffc073fff8000000ffffff800007fffff,⟨[(24,-8,32),(24,0,32),(32,-8,32),(32,0,32)],0,64000⟩),
  (285,0xffffffffffffde3ffffffffffe007fc00ffff8000087ffffff804ffffffff,⟨[(16,0,32),(16,8,32),(20,0,32),(20,8,32)],16000,40000⟩),
  (286,0xffffffffffffce3ffffffffffe007fc001fff8000083ffffff8040fffffff,⟨[(20,0,32),(20,8,32),(24,0,32),(24,8,32)],20000,48000⟩),
  (287,0x10ffffffffffffce3ffffffffffe007fc003fff8000003ffffff80007ffffff,⟨[(24,0,32),(24,8,32),(32,0,32),(32,8,32)],24000,64000⟩)]
private def group35 : List Entry := batch35 ++ group36
private theorem cross35 : cross batch35 group35 = true := by decide +kernel
private theorem ok35 : Sound group35 :=
  combine (rows := batch35) (cols := group36) cross35 ok36

private def batch34 : List Entry := [
  (272,0xfffffffffffffe3ffffffffffe007fc00dfff800019fffffff90fffffffff,⟨[(12,4,32),(12,8,32),(16,4,32),(16,8,32)],18928,32000⟩),
  (273,0x480000010fffffffffffffe3ffffffffffe001fc004bff8004fffffffffbffffffffff,⟨[(10,8,32),(10,12,32),(12,8,32),(12,12,32)],23856,24000⟩),
  (274,0x80000010fffffffffffffe3ffffffffffe001fc00cfff80047bfffffff97fffffffff,⟨[(12,8,32),(12,12,32),(16,8,32),(16,12,32)],25856,32000⟩),
  (275,0x700060000000ffffffffffffc0000000fffffffffffffffff8000482ffffff800000dffff,⟨[(16,-32,32),(16,-24,32),(24,-32,32),(24,-24,32)],0,48000⟩),
  (276,0x400000000000ffffffffffffc000000ffffffe7fffc7fffff8000082ffffff800000fffff,⟨[(16,-24,32),(16,-16,32),(20,-24,32),(20,-16,32)],0,40000⟩),
  (277,0x400000000000ffffffffffffc000000dfffffe7fffc7fffff8000080ffffff8000005ffff,⟨[(20,-24,32),(20,-16,32),(24,-24,32),(24,-16,32)],0,48000⟩),
  (278,0x700021000000ffffffffffffc00000047ffffffffff7fffff8000080f7ffff8000000ffff,⟨[(24,-32,32),(24,-24,32),(32,-32,32),(32,-24,32)],0,64000⟩),
  (279,0x400000000000ffffffffffffc00000bdfffffeffffe5fffff8000000f7ffff8000004ffff,⟨[(24,-24,32),(24,-16,32),(32,-24,32),(32,-16,32)],0,64000⟩)]
private def group34 : List Entry := batch34 ++ group35
private theorem cross34 : cross batch34 group34 = true := by decide +kernel
private theorem ok34 : Sound group34 :=
  combine (rows := batch34) (cols := group35) cross34 ok35

private def batch33 : List Entry := [
  (264,0xffffffffffffc00ffffffffffe03ffc3fffff8000083ffffff8001fffffff,⟨[(12,-8,32),(12,0,32),(16,-8,32),(16,0,32)],0,32000⟩),
  (265,0xfffffffffffffc3ffffffffffe03ffc07ffff873ffffffffffbffffffffff,⟨[(0,0,32),(0,4,32),(4,0,32),(4,4,32)],0,8000⟩),
  (266,0xfffffffffffffc1ffffffffffe03ffc07ffff8017fffffffff9ffffffffff,⟨[(4,0,32),(4,4,32),(8,0,32),(8,4,32)],4000,16000⟩),
  (267,0xfffffffffffffc3ffffffffffe007fc03ffff811ffffffffffbffffffffff,⟨[(4,4,32),(4,6,32),(8,4,32),(8,6,32)],10928,16000⟩),
  (268,0x400000000fffffffffffffe3ffffffffffe007fc01ffff811ffffffffffbffffffffff,⟨[(4,6,32),(4,8,32),(8,6,32),(8,8,32)],14392,16000⟩),
  (269,0xffffffffffffcc1ffffffffffe03ffc07ffff80007bfffffff80fffffffff,⟨[(8,0,32),(8,4,32),(12,0,32),(12,4,32)],8000,24000⟩),
  (270,0xfffffffffffffe3ffffffffffe007fc01ffff8004fffffffff97fffffffff,⟨[(8,4,32),(8,8,32),(12,4,32),(12,8,32)],14928,24000⟩),
  (271,0xffffffffffffcc1ffffffffffe007fc01ffff8000097ffffff804ffffffff,⟨[(12,0,32),(12,4,32),(16,0,32),(16,4,32)],12000,32000⟩)]
private def group33 : List Entry := batch33 ++ group34
private theorem cross33 : cross batch33 group33 = true := by decide +kernel
private theorem ok33 : Sound group33 :=
  combine (rows := batch33) (cols := group34) cross33 ok34

private def batch32 : List Entry := [
  (256,0xffffffffffffc003c27ffffffe3fffc7fffffa317fffffffff803ffffffff,⟨[(0,-12,32),(0,-10,32),(8,-12,32),(8,-10,32)],0,16000⟩),
  (257,0xffffffffffffc803dbfffffffe3fffc7fffff8317fffffffff83fffffffff,⟨[(0,-10,32),(0,-8,32),(8,-10,32),(8,-8,32)],0,16000⟩),
  (258,0xffffffffffffc002c7fffffffe3fffc7fffff8000793ffffff80003ffffff,⟨[(8,-12,32),(8,-8,32),(16,-12,32),(16,-8,32)],0,32000⟩),
  (259,0xffffffffffffcc03fffffffffe0fffc0fffff8317fffffffff83fffffffff,⟨[(0,-8,32),(0,-4,32),(2,-8,32),(2,-4,32)],0,4000⟩),
  (260,0xffffffffffffec0ffffffffffe03ffc07ffff831ffffffffff9ffffffffff,⟨[(0,-4,32),(0,0,32),(2,-4,32),(2,0,32)],0,4000⟩),
  (261,0xffffffffffffcc0ffffffffffe0fffc0fffff8317fffffffff87fffffffff,⟨[(2,-8,32),(2,0,32),(4,-8,32),(4,0,32)],0,8000⟩),
  (262,0xffffffffffffcc0ffffffffffe0fffc1fffff8003fffffffff83fffffffff,⟨[(4,-8,32),(4,0,32),(8,-8,32),(8,0,32)],0,16000⟩),
  (263,0xffffffffffffcc0ffffffffffe0fffc1fffff8000797ffffff805ffffffff,⟨[(8,-8,32),(8,0,32),(12,-8,32),(12,0,32)],0,24000⟩)]
private def group32 : List Entry := batch32 ++ group33
private theorem cross32 : cross batch32 group32 = true := by decide +kernel
private theorem ok32 : Sound group32 :=
  combine (rows := batch32) (cols := group33) cross32 ok33

private def batch31 : List Entry := [
  (248,0x780060000000ffffffffffffc0000003effffffffffffffff8202f93ffffff80000cfffff,⟨[(8,-32,32),(8,-24,32),(16,-32,32),(16,-24,32)],0,32000⟩),
  (249,0xffffffffffffc002c047fffffe7fffc7ffffff713fffffffff803bfffffff,⟨[(0,-24,32),(0,-16,32),(4,-24,32),(4,-16,32)],0,8000⟩),
  (250,0xffffffffffffc000c007fffffe7fffc7fffff8203fb7ffffff80019ffffff,⟨[(4,-24,32),(4,-16,32),(8,-24,32),(8,-16,32)],0,16000⟩),
  (251,0xffffffffffffc000c007fffffe7fffc7fffff8002783ffffff80001dfffff,⟨[(8,-24,32),(8,-16,32),(12,-24,32),(12,-16,32)],0,24000⟩),
  (252,0xffffffffffffc0000007fffffe7fffc7fffff8000483ffffff80000cfffff,⟨[(12,-24,32),(12,-16,32),(16,-24,32),(16,-16,32)],0,32000⟩),
  (253,0xffffffffffffc003c06ffffffe3fffc7fffffb313fffffffff803ffffffff,⟨[(0,-16,32),(0,-12,32),(4,-16,32),(4,-12,32)],0,8000⟩),
  (254,0xffffffffffffc002c06ffffffe3fffc7fffff8202f97ffffff8001fffffff,⟨[(4,-16,32),(4,-12,32),(8,-16,32),(8,-12,32)],0,16000⟩),
  (255,0xffffffffffffc000c07ffffffe7fffcffffff8000783ffffff80001ffffff,⟨[(8,-16,32),(8,-12,32),(16,-16,32),(16,-12,32)],0,32000⟩)]
private def group31 : List Entry := batch31 ++ group32
private theorem cross31 : cross batch31 group31 = true := by decide +kernel
private theorem ok31 : Sound group31 :=
  combine (rows := batch31) (cols := group32) cross31 ok32

private def batch30 : List Entry := [
  (240,0x7fffffffffff00014000000c3ffffffffffff1fc003fbc0c07ffffffafe0107ffffffffff,⟨[(16,12,-32),(16,16,-32),(24,12,-32),(24,16,-32)],36784,48000⟩),
  (241,0x7fffffffffff00014000000c3ffffffffffff1fc003f8c0007ffffff8e40007ffffffeb4d,⟨[(24,8,-32),(24,16,-32),(32,8,-32),(32,16,-32)],37856,64000⟩),
  (242,0x7fffffffffff0001c000000c3ffffffffffff5f0003f8c0407ffffff8f60107ffffffffff,⟨[(20,16,-32),(20,20,-32),(24,16,-32),(24,20,-32)],47712,48000⟩),
  (243,0x7fffffffffff0003c000000cbffffffffffffff0003f8c0007ffffff8f60107ffffffffff,⟨[(24,16,-32),(24,24,-32),(32,16,-32),(32,24,-32)],51712,64000⟩),
  (244,0x10000000000ffffffffffffc000c003fffffeffffe7fffffff13fffffffff8003dffffff,⟨[(0,-32,32),(0,-24,32),(2,-32,32),(2,-24,32)],0,4000⟩),
  (245,0xffffffffffffc0008003effffeffffe7ffffff703ff7ffffff80019ffffff,⟨[(2,-32,32),(2,-24,32),(4,-32,32),(4,-24,32)],0,8000⟩),
  (246,0xffffffffffffc0008003effffeffffe7ffffff303fb7ffffff80001dfffff,⟨[(4,-32,32),(4,-24,32),(6,-32,32),(6,-24,32)],0,12000⟩),
  (247,0xffffffffffffc0000003effffeffffe7fffffa203f93ffffff80001dfffff,⟨[(6,-32,32),(6,-24,32),(8,-32,32),(8,-24,32)],0,16000⟩)]
private def group30 : List Entry := batch30 ++ group31
private theorem cross30 : cross batch30 group30 = true := by decide +kernel
private theorem ok30 : Sound group30 :=
  combine (rows := batch30) (cols := group31) cross30 ok31

private def batch29 : List Entry := [
  (232,0x7fffffffffff0000000000003ffffffe9f7801fffc3ffffc07ffffff8000007fffff00000,⟨[(20,-16,-32),(20,-8,-32),(24,-16,-32),(24,-8,-32)],0,48000⟩),
  (233,0x7fffffffffff0000000000003ffffffc9ff881ffff3ffffa07ffffff0000007ffff700000,⟨[(24,-16,-32),(24,-8,-32),(32,-16,-32),(32,-8,-32)],0,64000⟩),
  (234,0x7fffffffffff0000000000003ffffffffff9c5fffc3ffffc07ffffff8a00007ffffff0100,⟨[(16,-8,-32),(16,0,-32),(24,-8,-32),(24,0,-32)],0,48000⟩),
  (235,0x7fffffffffff0000000000007fffffffbff9d7ffe03fff5007ffffff0000007fffffb0000,⟨[(24,-8,-32),(24,0,-32),(32,-8,-32),(32,0,-32)],0,64000⟩),
  (236,0x7fffffffffff0000000000003ffffffffffff9ff803ffc0c07ffffff8e40007ffffffe30c,⟨[(16,0,-32),(16,8,-32),(20,0,-32),(20,8,-32)],16000,40000⟩),
  (237,0x7fffffffffff0000000000003ffffffffffdf1ff803ffc0007ffffff8a00007ffffffa104,⟨[(20,0,-32),(20,8,-32),(24,0,-32),(24,8,-32)],20000,48000⟩),
  (238,0x7fffffffffff0000000000043ffffffffffdf1ff803ffc0007ffffff0a00007ffffff2100,⟨[(24,0,-32),(24,8,-32),(32,0,-32),(32,8,-32)],24000,64000⟩),
  (239,0x7fffffffffff00004000000c3fffffffffffe1fd803ffc1c07ffffff8f60007ffffffff4d,⟨[(16,8,-32),(16,12,-32),(24,8,-32),(24,12,-32)],29856,48000⟩)]
private def group29 : List Entry := batch29 ++ group30
private theorem cross29 : cross batch29 group29 = true := by decide +kernel
private theorem ok29 : Sound group29 :=
  combine (rows := batch29) (cols := group30) cross29 ok30

private def batch28 : List Entry := [
  (224,0x7fffffffffff0000000000003fffffffffffe1ff803ffc0c07ffffffaf60007ffffffff4d,⟨[(12,4,-32),(12,8,-32),(16,4,-32),(16,8,-32)],18928,32000⟩),
  (225,0x7fffffffffff00004000000c3fffffffffffe1fc003fbc0c07ffffffefe0107ffffffffdd,⟨[(12,8,-32),(12,12,-32),(16,8,-32),(16,12,-32)],25856,32000⟩),
  (226,0x7ffffffffffff800200000003fff7ffc000001fffffffffff7ffffffc800007ffffe00000,⟨[(16,-32,-32),(16,-24,-32),(24,-32,-32),(24,-24,-32)],0,48000⟩),
  (227,0x7fffffffffffc000000000003ffffffc1a0001ffffffffffe7ffffff8800007fffff00000,⟨[(16,-24,-32),(16,-16,-32),(24,-24,-32),(24,-16,-32)],0,48000⟩),
  (228,0x7ffffffffffff000010000003fff3ffc100001ffffffffffe7ffffff8000007fffe000000,⟨[(24,-32,-32),(24,-24,-32),(32,-32,-32),(32,-24,-32)],0,64000⟩),
  (229,0x7fffffffffff8000000000003fff7ffc1a0001ffffbfffff47ffffff0000007fffe000000,⟨[(24,-24,-32),(24,-20,-32),(32,-24,-32),(32,-20,-32)],0,64000⟩),
  (230,0x7fffffffffff0000000000003ffffffc1b4001ffffbfffff07ffffff0000007ffff000000,⟨[(24,-20,-32),(24,-16,-32),(32,-20,-32),(32,-16,-32)],0,64000⟩),
  (231,0x7fffffffffff0000000000003ffffffe9f7801fffc3ffffc87ffffff8a00007fffffa0000,⟨[(16,-16,-32),(16,-8,-32),(20,-16,-32),(20,-8,-32)],0,40000⟩)]
private def group28 : List Entry := batch28 ++ group29
private theorem cross28 : cross batch28 group28 = true := by decide +kernel
private theorem ok28 : Sound group28 :=
  combine (rows := batch28) (cols := group29) cross28 ok29

private def batch27 : List Entry := [
  (216,0x7fffffffffff0000000000003ffffffffffdc1fffc3ffffc07ffffffef40007ffffffeb04,⟨[(8,-8,-32),(8,0,-32),(12,-8,-32),(12,0,-32)],0,24000⟩),
  (217,0x7fffffffffff0000000000003ffffffffff9c1ffe03fff5c87ffffff8e00007ffffffa100,⟨[(12,-8,-32),(12,0,-32),(16,-8,-32),(16,0,-32)],0,32000⟩),
  (218,0x7fffffffffff0000000000003ffffffffffff5ffe03fff5c07fffffffffaf87ffffffffff,⟨[(0,0,-32),(0,4,-32),(4,0,-32),(4,4,-32)],0,8000⟩),
  (219,0x7fffffffffff0000000000003fffffffffffc5ffe03ffe5c07ffffffffe0907fffffffffd,⟨[(4,0,-32),(4,4,-32),(8,0,-32),(8,4,-32)],4000,16000⟩),
  (220,0x7fffffffffff0001000000003ffffffffffff9ff803ffc0c07ffffffffe8987ffffffffff,⟨[(4,4,-32),(4,8,-32),(6,4,-32),(6,8,-32)],10928,12000⟩),
  (221,0x7fffffffffff0000000000003ffffffffffff9ff803ffc0c07ffffffffe0907ffffffffff,⟨[(6,4,-32),(6,8,-32),(8,4,-32),(8,8,-32)],12928,16000⟩),
  (222,0x7fffffffffff0000000000003ffffffffffdd5ffe03fff5c87ffffffefe0007ffffffff4c,⟨[(8,0,-32),(8,4,-32),(16,0,-32),(16,4,-32)],8000,32000⟩),
  (223,0x7fffffffffff0000000000003ffffffffffff1ff803ffc1c07ffffffffe0107ffffffffdd,⟨[(8,4,-32),(8,8,-32),(12,4,-32),(12,8,-32)],14928,24000⟩)]
private def group27 : List Entry := batch27 ++ group28
private theorem cross27 : cross batch27 group27 = true := by decide +kernel
private theorem ok27 : Sound group27 :=
  combine (rows := batch27) (cols := group28) cross27 ok28

private def batch26 : List Entry := [
  (208,0x7fffffffffff0000000000003fffffffffe401ffff3ffffe07fffffffffc907ffffffffcc,⟨[(0,-12,-32),(0,-8,-32),(4,-12,-32),(4,-8,-32)],0,8000⟩),
  (209,0x7fffffffffff0000000000003fffffffffe001ffff3ffffe87ffffffffc0007ffffffe100,⟨[(4,-12,-32),(4,-8,-32),(8,-12,-32),(8,-8,-32)],0,16000⟩),
  (210,0x7fffffffffff0000000000003fffffffdff001ffff3fffff87ffffffef00007ffffff0100,⟨[(8,-12,-32),(8,-8,-32),(16,-12,-32),(16,-8,-32)],0,32000⟩),
  (211,0x7fffffffffff0000000000003ffffffffffc01fffc3ffffc07fffffffff8907ffffffffcc,⟨[(0,-8,-32),(0,-4,-32),(2,-8,-32),(2,-4,-32)],0,4000⟩),
  (212,0x7fffffffffff0000000000003fffffffffff81ffe03fff5c07fffffffff8987fffffffffd,⟨[(0,-4,-32),(0,0,-32),(2,-4,-32),(2,0,-32)],0,4000⟩),
  (213,0x7fffffffffff0000000000003ffffffffffc01fffc3ffffc07fffffffff0007ffffffffcc,⟨[(2,-8,-32),(2,-4,-32),(4,-8,-32),(4,-4,-32)],0,8000⟩),
  (214,0x7fffffffffff0000000000003ffffffffffd81ffe03fff5c07fffffffff8907ffffffffdc,⟨[(2,-4,-32),(2,0,-32),(4,-4,-32),(4,0,-32)],0,8000⟩),
  (215,0x7fffffffffff0000000000003ffffffffffd81fffc3ffffc07ffffffffe0007ffffffffcc,⟨[(4,-8,-32),(4,0,-32),(8,-8,-32),(8,0,-32)],0,16000⟩)]
private def group26 : List Entry := batch26 ++ group27
private theorem cross26 : cross batch26 group26 = true := by decide +kernel
private theorem ok26 : Sound group26 :=
  combine (rows := batch26) (cols := group27) cross26 ok27

private def batch25 : List Entry := [
  (200,0x7fffffffffff0000000000003fffffffdc0001ffffbfffff87ffffffffff807fffffffb00,⟨[(0,-24,-32),(0,-16,-32),(4,-24,-32),(4,-16,-32)],0,8000⟩),
  (201,0x7fffffffffff0000000000003fffffff980001ffffbfffff87ffffffffd0007ffffff8000,⟨[(4,-24,-32),(4,-16,-32),(8,-24,-32),(8,-16,-32)],0,16000⟩),
  (202,0x7fffffffffff0000000000003ffffffe980001ffffbfffff87fffffffe00007fffffe0000,⟨[(8,-24,-32),(8,-16,-32),(12,-24,-32),(12,-16,-32)],0,24000⟩),
  (203,0x7fffffffffff0000000000003ffffffc180001ffffbfffff87ffffffca00007fffff80000,⟨[(12,-24,-32),(12,-16,-32),(16,-24,-32),(16,-16,-32)],0,32000⟩),
  (204,0x7fffffffffff0000000000003ffffffffe0001ffff3fffff87fffffffffc807ffffffff00,⟨[(0,-16,-32),(0,-12,-32),(4,-16,-32),(4,-12,-32)],0,8000⟩),
  (205,0x7fffffffffff0000000000003fffffffde0001ffff3fffff87ffffffff50007ffffffa100,⟨[(4,-16,-32),(4,-12,-32),(8,-16,-32),(8,-12,-32)],0,16000⟩),
  (206,0x7fffffffffff0000000000003fffffff9f0001ffff3fffff87ffffffee00007ffffff0000,⟨[(8,-16,-32),(8,-12,-32),(12,-16,-32),(12,-12,-32)],0,24000⟩),
  (207,0x7fffffffffff0000000000003ffffffe9b0001ffff3ffffe87ffffff8a00007fffffa0000,⟨[(12,-16,-32),(12,-12,-32),(16,-16,-32),(16,-12,-32)],0,32000⟩)]
private def group25 : List Entry := batch25 ++ group26
private theorem cross25 : cross batch25 group25 = true := by decide +kernel
private theorem ok25 : Sound group25 :=
  combine (rows := batch25) (cols := group26) cross25 ok26

private def batch24 : List Entry := [
  (192,0x720075e00000ffffffffffffc000000063fffffffffffffff8000482ffffff8000004ffff,⟨[(16,-32,24),(16,-32,32),(24,-32,24),(24,-32,32)],0,48000⟩),
  (193,0x700075e10000ffffffffffffc000000063fffffffff7fffff8000080f7ffff80000005fff,⟨[(24,-32,24),(24,-32,32),(32,-32,24),(32,-32,32)],0,64000⟩),
  (194,0x7fffffffffff0080000000003ffffff2000001ffffffffffc7ffffffffff807ffffffe000,⟨[(0,-32,-32),(0,-28,-32),(4,-32,-32),(4,-28,-32)],0,8000⟩),
  (195,0x7fffffffffff8000000000003ffffff8000001ffffffffffc7ffffffffdd007fffffe0000,⟨[(4,-32,-32),(4,-28,-32),(8,-32,-32),(8,-28,-32)],0,16000⟩),
  (196,0x7fffffffffff0000000000003fffffff800001ffffbfffffc7ffffffffff807ffffffe000,⟨[(0,-28,-32),(0,-24,-32),(4,-28,-32),(4,-24,-32)],0,8000⟩),
  (197,0x7fffffffffff0000000000003ffffffe000001ffffbfffffc7ffffffffdc007fffffe0000,⟨[(4,-28,-32),(4,-24,-32),(8,-28,-32),(8,-24,-32)],0,16000⟩),
  (198,0x7ffffffffffffc00200000003ffffff8000001ffffffffffffffffffff10007fffff80000,⟨[(8,-32,-32),(8,-28,-32),(16,-32,-32),(16,-28,-32)],0,32000⟩),
  (199,0x7ffffffffffff800200000003ffffffc000001fffffffffffffffffffe10007fffff80000,⟨[(8,-28,-32),(8,-24,-32),(16,-28,-32),(16,-24,-32)],0,32000⟩)]
private def group24 : List Entry := batch24 ++ group25
private theorem cross24 : cross batch24 group24 = true := by decide +kernel
private theorem ok24 : Sound group24 :=
  combine (rows := batch24) (cols := group25) cross24 ok25

private def batch23 : List Entry := [
  (184,0x7f807fe00000ffffffffffffc0000003e09ffffffffffffffff73fffffffff80011dfffff,⟨[(0,-32,24),(0,-32,28),(8,-32,24),(8,-32,28)],0,16000⟩),
  (185,0x7e0075a00000ffffffffffffc000000060bffffffffffffffa202f83ffffff800008dffff,⟨[(8,-32,24),(8,-32,28),(16,-32,24),(16,-32,28)],0,32000⟩),
  (186,0x410000000000ffffffffffffc0008003e5fffffffff7fffffff33fffffffff80039ffffff,⟨[(0,-32,28),(0,-32,32),(4,-32,28),(4,-32,32)],0,8000⟩),
  (187,0x400000000000ffffffffffffc0000003e4ffffffffe7ffffff303fb7ffffff80001dfffff,⟨[(4,-32,28),(4,-32,32),(6,-32,28),(6,-32,32)],0,12000⟩),
  (188,0x400000000000ffffffffffffc0000001e0ffffffffe7fffffa303f93ffffff80000cfffff,⟨[(6,-32,28),(6,-32,32),(8,-32,28),(8,-32,32)],0,16000⟩),
  (189,0x7e0075000000ffffffffffffc000000161fffffffffffffffa202f93ffffff800008fffff,⟨[(8,-32,28),(8,-32,32),(16,-32,28),(16,-32,32)],0,32000⟩),
  (190,0x7e007fef8000ffffffffffffc0000000001ffffffffffffff8000480ffffff8000000dfff,⟨[(16,-32,16),(16,-32,24),(24,-32,16),(24,-32,24)],0,48000⟩),
  (191,0x7e007fefa000ffffffffffffc0000000017ffffffffffffff8000000f1bfff800000004ff,⟨[(24,-32,16),(24,-32,24),(32,-32,16),(32,-32,24)],0,64000⟩)]
private def group23 : List Entry := batch23 ++ group24
private theorem cross23 : cross batch23 group23 = true := by decide +kernel
private theorem ok23 : Sound group23 :=
  combine (rows := batch23) (cols := group24) cross23 ok24

private def batch22 : List Entry := [
  (176,0x7f807fffa000ffffffffffffc000000000027fffffffffffff202480fdffff800000004b3,⟨[(12,-32,10),(12,-32,12),(16,-32,10),(16,-32,12)],0,32000⟩),
  (177,0x7ff07fff8000ffffffffffffc00000006007ffffffffffffffffffffffffff80031cfffff,⟨[(0,-32,12),(0,-32,16),(16,-32,12),(16,-32,16)],0,32000⟩),
  (178,0x7ff07ffffee1fffeffffffffc000000000000ffffffffffffff83480f09fef80000000002,⟨[(16,-32,0),(16,-32,8),(24,-32,0),(24,-32,8)],0,48000⟩),
  (179,0x7fb07ffffee7fffcbfffffffc04000000000fffffffffffffe000000501f4780000000000,⟨[(24,-32,0),(24,-32,8),(32,-32,0),(32,-32,8)],0,64000⟩),
  (180,0x7f807fffb200ffffffffffffc0000000000bfffffffffffffe202480f5ffff800000004fb,⟨[(16,-32,8),(16,-32,16),(24,-32,8),(24,-32,16)],0,48000⟩),
  (181,0x7e807ffff620ffffffffffffc0000000000bfffffffffffff8000000f09fff80000000023,⟨[(24,-32,8),(24,-32,16),(32,-32,8),(32,-32,16)],0,64000⟩),
  (182,0x7fc07fff0000ffffffffffffc0000001608fffffffffffffffffffffffffff80011dfffff,⟨[(0,-32,16),(0,-32,24),(8,-32,16),(8,-32,24)],0,16000⟩),
  (183,0x7f807fff0000ffffffffffffc0000000601fffffffffffffff303f83ffffff800000dffff,⟨[(8,-32,16),(8,-32,24),(16,-32,16),(16,-32,24)],0,32000⟩)]
private def group22 : List Entry := batch22 ++ group23
private theorem cross22 : cross batch22 group22 = true := by decide +kernel
private theorem ok22 : Sound group22 :=
  combine (rows := batch22) (cols := group23) cross22 ok23

private def batch21 : List Entry := [
  (168,0x7ff87ffff800ffffffffffffc0000000000621ffffffffffffffffffffffffea2318cffff,⟨[(0,-32,6),(0,-32,8),(4,-32,6),(4,-32,8)],0,8000⟩),
  (169,0x7ff87ffffe00ffffffffffffc0000000000203ffffffffffffffffffffffffc000004defb,⟨[(4,-32,4),(4,-32,8),(8,-32,4),(8,-32,8)],0,16000⟩),
  (170,0x7ff07ffffe20ffffffffffffc000000000000bffffffffffffff3ff2ffffff800000004b3,⟨[(8,-32,4),(8,-32,8),(16,-32,4),(16,-32,8)],0,32000⟩),
  (171,0x7ff87fffe000ffffffffffffc000000000062bffffffffffffffffffffffffea2318cffff,⟨[(0,-32,8),(0,-32,10),(4,-32,8),(4,-32,10)],0,8000⟩),
  (172,0x7ff07fffe000ffffffffffffc000000000022bffffffffffffff3ff7ffffff800000cfeff,⟨[(4,-32,8),(4,-32,10),(8,-32,8),(8,-32,10)],0,16000⟩),
  (173,0x7fc07ffff000ffffffffffffc000000000002ffffffffffffff83f92ffffff800000054fb,⟨[(8,-32,8),(8,-32,10),(16,-32,8),(16,-32,10)],0,32000⟩),
  (174,0x7ff07fffc000ffffffffffffc000000000073fffffffffffffffffffffffff80231cdffff,⟨[(0,-32,10),(0,-32,12),(8,-32,10),(8,-32,12)],0,16000⟩),
  (175,0x7f807fffa000ffffffffffffc000000000023ffffffffffffff03f82ffffff8000000defb,⟨[(8,-32,10),(8,-32,12),(12,-32,10),(12,-32,12)],0,24000⟩)]
private def group21 : List Entry := batch21 ++ group22
private theorem cross21 : cross batch21 group21 = true := by decide +kernel
private theorem ok21 : Sound group21 :=
  combine (rows := batch21) (cols := group22) cross21 ok22

private def batch20 : List Entry := [
  (160,0x7fffffffffe1ffffbffffff000000000000001ffffffffffffffffffffffffffffd8cdef3,⟨[(0,-32,-2),(0,-32,0),(16,-32,-2),(16,-32,0)],0,32000⟩),
  (161,0x7fffffffffffffc03fffb10033fc2000000001fffffffffffffffffed015007fe00000000,⟨[(16,-32,-16),(16,-32,-8),(24,-32,-16),(24,-32,-8)],0,48000⟩),
  (162,0x7fffffffffffff403ffff31033fc2000000001fffffffffffffffec000000078000000000,⟨[(24,-32,-16),(24,-32,-8),(32,-32,-16),(32,-32,-8)],0,64000⟩),
  (163,0x7ffbfffffffffff83fffff7101d00000000001ffffffffffffffbfe0d01f0360000000000,⟨[(16,-32,-8),(16,-32,0),(24,-32,-8),(24,-32,0)],0,48000⟩),
  (164,0x7ffb7fffffffffc03ffff73103d40000000001fffffffffffffc240000010000000000000,⟨[(24,-32,-8),(24,-32,-4),(32,-32,-8),(32,-32,-4)],0,64000⟩),
  (165,0x7ff17fffffffffd83fffff7340d00000000003ffffffffffffa8200000050000000000000,⟨[(24,-32,-4),(24,-32,0),(32,-32,-4),(32,-32,0)],0,64000⟩),
  (166,0x7fff7fffffe0fffffffffffb00000000000001ffffffffffffffffffffffffffbb98cfefb,⟨[(0,-32,0),(0,-32,4),(16,-32,0),(16,-32,4)],0,32000⟩),
  (167,0x7ffb7ffffe00ffffffffffff80000000000201ffffffffffffffffffffffffeb3318cffff,⟨[(0,-32,4),(0,-32,6),(4,-32,4),(4,-32,6)],0,8000⟩)]
private def group20 : List Entry := batch20 ++ group21
private theorem cross20 : cross batch20 group20 = true := by decide +kernel
private theorem ok20 : Sound group20 :=
  combine (rows := batch20) (cols := group21) cross20 ok21

private def batch19 : List Entry := [
  (152,0x7ffffffffffffff83fffc0003ff80000000001fffffffffffffffffffffffffffffecd000,⟨[(0,-32,-12),(0,-32,-10),(8,-32,-12),(8,-32,-10)],0,16000⟩),
  (153,0x7ffffffffffffff83ffff0003be00000000001fffffffffffffffffffffffffffffccd400,⟨[(0,-32,-10),(0,-32,-9),(8,-32,-10),(8,-32,-9)],0,16000⟩),
  (154,0x7ffffffffffffffc3ffff0003bc00000000001fffffffffffffffffffffffffffffccd4a2,⟨[(0,-32,-9),(0,-32,-8),(8,-32,-9),(8,-32,-8)],0,16000⟩),
  (155,0x7fffffffffffffe03ffff00033f40000000001fffffffffffffffffffd1f017ffb0000000,⟨[(8,-32,-12),(8,-32,-8),(16,-32,-12),(16,-32,-8)],0,32000⟩),
  (156,0x7ffffffffffffffc3ffffc003a400000000001fffffffffffffffffffffffffffffccd4a2,⟨[(0,-32,-8),(0,-32,-6),(8,-32,-8),(8,-32,-6)],0,16000⟩),
  (157,0x7ffffffffffffffebfffff0030000000000001fffffffffffffffffffffffffffffccdca2,⟨[(0,-32,-6),(0,-32,-4),(8,-32,-6),(8,-32,-4)],0,16000⟩),
  (158,0x7ffffffffffffff83ffff71000c00000000001fffffffffffffffffffd9fe7ff200000000,⟨[(8,-32,-8),(8,-32,-4),(16,-32,-8),(16,-32,-4)],0,32000⟩),
  (159,0x7ffffffffffffffebffffff000000000000001ffffffffffffffffffffffffffffdccdcf2,⟨[(0,-32,-4),(0,-32,-2),(16,-32,-4),(16,-32,-2)],0,32000⟩)]
private def group19 : List Entry := batch19 ++ group20
private theorem cross19 : cross batch19 group19 = true := by decide +kernel
private theorem ok19 : Sound group19 :=
  combine (rows := batch19) (cols := group20) cross19 ok20

private def batch18 : List Entry := [
  (144,0x7ffffffffffff7800f4000003fffbc00000001fffffffffff7ffffffffdf007fffffc0000,⟨[(4,-32,-28),(4,-32,-24),(8,-32,-28),(8,-32,-24)],0,16000⟩),
  (145,0x7fffffffffffff003b4000003fffbf90000001ffffffffffffffffffff14007fffff80000,⟨[(8,-32,-32),(8,-32,-24),(16,-32,-32),(16,-32,-24)],0,32000⟩),
  (146,0x7fffffffffffffc03ff000003fffb000000001fffffffffffffffffffffff77fffffe8000,⟨[(0,-32,-24),(0,-32,-20),(8,-32,-24),(8,-32,-20)],0,16000⟩),
  (147,0x7fffffffffffffe03ffd00003fffa000000001ffffffffffffffffffffffff7fffffc8000,⟨[(0,-32,-20),(0,-32,-16),(8,-32,-20),(8,-32,-16)],0,16000⟩),
  (148,0x7fffffffffffffc03ffd00003fff2400000001fffffffffffffffffffe1d007ffffe00000,⟨[(8,-32,-24),(8,-32,-16),(16,-32,-24),(16,-32,-16)],0,32000⟩),
  (149,0x7ffffffffffff9003bc100003fff3db8000001ffffffffffffffffffc800007ffff400000,⟨[(16,-32,-32),(16,-32,-24),(32,-32,-32),(32,-32,-24)],0,64000⟩),
  (150,0x7fffffffffffff003fdf90003ffc2490000001ffffffffffffffffffc000007fffa000000,⟨[(16,-32,-24),(16,-32,-16),(32,-32,-24),(32,-32,-16)],0,64000⟩),
  (151,0x7ffffffffffffff83fff80003fff0000000001ffffffffffffffffffffffffffffffcc000,⟨[(0,-32,-16),(0,-32,-12),(16,-32,-16),(16,-32,-12)],0,32000⟩)]
private def group18 : List Entry := batch18 ++ group19
private theorem cross18 : cross batch18 group18 = true := by decide +kernel
private theorem ok18 : Sound group18 :=
  combine (rows := batch18) (cols := group19) cross18 ok19

private def batch17 : List Entry := [
  (136,0x4f80007ffffffffffffffffffffffffffffe00004000007800000037ffff94cc7ffffff,⟨[(32,16,8),(32,16,16),(32,18,8),(32,18,16)],59712,64000⟩),
  (137,0x4f80007ffffffffffffffffffffffffffffe00004000007800000137ffff94ccfffffff,⟨[(32,18,8),(32,18,16),(32,19,8),(32,19,16)],63176,64000⟩),
  (138,0xf800009fffffffffffffffffffffffffffe0000c00000f8000001ffffff94ccfffffff,⟨[(32,16,16),(32,16,20),(32,20,16),(32,20,20)],59712,64000⟩),
  (139,0xc8000001ffffffffffffffffffffffffffe0000c00001f8000001ffffff94ccfffffff,⟨[(32,16,20),(32,16,24),(32,20,20),(32,20,24)],59712,64000⟩),
  (140,0x480000010fffffffffffffffffffffffffe0003c00007f8000003ffffff90cdfffffff,⟨[(32,16,24),(32,16,32),(32,20,24),(32,20,32)],59712,64000⟩),
  (141,0x7fffffffffff8080000000003fffffe2000001ffffffffffe7ffffffffffc07ffffffc000,⟨[(0,-32,-32),(0,-32,-28),(4,-32,-32),(4,-32,-28)],0,8000⟩),
  (142,0x7fffffffffffc0c004c000003ffffe00000001fffffffffff7ffffffffffc07fffffe8000,⟨[(0,-32,-28),(0,-32,-24),(4,-32,-28),(4,-32,-24)],0,8000⟩),
  (143,0x7fffffffffff8100030000003fffffc0000001fffffffffff7ffffffffdd007fffffe0000,⟨[(4,-32,-32),(4,-32,-28),(8,-32,-32),(8,-32,-28)],0,16000⟩)]
private def group17 : List Entry := batch17 ++ group18
private theorem cross17 : cross batch17 group17 = true := by decide +kernel
private theorem ok17 : Sound group17 :=
  combine (rows := batch17) (cols := group18) cross17 ok18

private def batch16 : List Entry := [
  (128,0x3fffffffffff007fc01afffffffffffffffffe000000000004dfc06d0000007ffffffefdf,⟨[(32,18,-8),(32,18,-4),(32,19,-8),(32,19,-4)],63176,64000⟩),
  (129,0x1fff9fffffff00ffc4fffffffffffffffffffe0000000000000fc00c0000007ffffffffff,⟨[(32,16,-4),(32,16,0),(32,18,-4),(32,18,0)],59712,64000⟩),
  (130,0xfff9fffffff00ffc4fffffffffffffffffffe0000000000000ec00c0000007ffffffffff,⟨[(32,18,-4),(32,18,0),(32,19,-4),(32,19,0)],63176,64000⟩),
  (131,0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000201bfddcfffffff,⟨[(32,16,0),(32,16,4),(32,17,0),(32,17,4)],59712,64000⟩),
  (132,0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000601ffffefffffff,⟨[(32,17,0),(32,17,4),(32,18,0),(32,18,4)],61444,64000⟩),
  (133,0x1ff827fffff07ffdffffffffffffffffffffe00000000000000000000603ffffffffffff,⟨[(32,18,0),(32,18,4),(32,19,0),(32,19,4)],63176,64000⟩),
  (134,0xff800effff3ffffffffffffffffffffffffe00000000000000000002ebfff5dcfffffff,⟨[(32,16,4),(32,16,8),(32,18,4),(32,18,8)],59712,64000⟩),
  (135,0xff800effff3ffffffffffffffffffffffffe00000000000000000002ebfff5dcfffffff,⟨[(32,18,4),(32,18,8),(32,19,4),(32,19,8)],63176,64000⟩)]
private def group16 : List Entry := batch16 ++ group17
private theorem cross16 : cross batch16 group16 = true := by decide +kernel
private theorem ok16 : Sound group16 :=
  combine (rows := batch16) (cols := group17) cross16 ok17

private def batch15 : List Entry := [
  (120,0x480000010fffffffffffffe7ffffffffffe0003c00007f8000001ffffff80402ffffff,⟨[(32,8,16),(32,8,32),(32,12,16),(32,12,32)],45856,64000⟩),
  (121,0xc8000001ffffffffffffffffffffffffffe0003c00007f8000001ffffff90407ffffff,⟨[(32,12,16),(32,12,32),(32,16,16),(32,16,32)],52784,64000⟩),
  (122,0x7fffffffffff0001c000000cfffffffffffffff0003e040007ffffff0a00007ffffffe34d,⟨[(32,16,-32),(32,16,-24),(32,20,-32),(32,20,-24)],59712,64000⟩),
  (123,0x7fffffffffff0007c00000ffffffffffffffffc0003e000007ffffff0200007ffffffe35d,⟨[(32,16,-24),(32,16,-16),(32,20,-24),(32,20,-16)],59712,64000⟩),
  (124,0x7fffffffffff0027c0007fffffffffffffffff000038000007fff97f0000007ffffff235d,⟨[(32,16,-16),(32,16,-8),(32,18,-16),(32,18,-8)],59712,64000⟩),
  (125,0x7fffffffffff0027c0007fffffffffffffffff000038000007fff97f0200007ffffffe35d,⟨[(32,18,-16),(32,18,-8),(32,19,-16),(32,19,-8)],63176,64000⟩),
  (126,0x3fffffffffff007fc01afffffffffffffffffe000000000004cfc04c0000007ffffff235f,⟨[(32,16,-8),(32,16,-4),(32,17,-8),(32,17,-4)],59712,64000⟩),
  (127,0x3fffffffffff007fc01afffffffffffffffffe000000000004dfc04d0000007ffffffe35f,⟨[(32,17,-8),(32,17,-4),(32,18,-8),(32,18,-4)],61444,64000⟩)]
private def group15 : List Entry := batch15 ++ group16
private theorem cross15 : cross batch15 group15 = true := by decide +kernel
private theorem ok15 : Sound group15 :=
  combine (rows := batch15) (cols := group16) cross15 ok16

private def batch14 : List Entry := [
  (112,0x11ff8fffffff1ffffffffffffffffffffffffe000000000000000000000009f4c423323ff,⟨[(32,8,0),(32,8,4),(32,12,0),(32,12,4)],45856,64000⟩),
  (113,0x1ff82ffffff1ffffffffffffffffffffffffe00000000000000000000001bf4cc67f6fff,⟨[(32,12,0),(32,12,4),(32,14,0),(32,14,4)],52784,64000⟩),
  (114,0x1ff827fffff0fffdffffffffffffffffffffe00000000000000000000203ffddce7fffff,⟨[(32,14,0),(32,14,4),(32,16,0),(32,16,4)],56248,64000⟩),
  (115,0xff801efffffffffffffffffffffffffffffe0000000000000000000021fffccc67fffff,⟨[(32,8,4),(32,8,6),(32,16,4),(32,16,6)],45856,64000⟩),
  (116,0xff801c7ffffffffffffffffffffffffffffe0000000000080000000063fff4c467fffff,⟨[(32,8,6),(32,8,8),(32,16,6),(32,16,8)],45856,64000⟩),
  (117,0x1780107ffffffffffffffffffffffffffffe0000c000007800000000bfff8000037ffff,⟨[(32,0,8),(32,0,16),(32,8,8),(32,8,16)],32000,64000⟩),
  (118,0xff80007ffffffffffffffffffffffffffffe0000c000007800000013fffff4c46ffffff,⟨[(32,8,8),(32,8,16),(32,16,8),(32,16,16)],45856,64000⟩),
  (119,0x80000810ffffffffffffde3ffffffffffe0003c0003bf8000000f7ffff80002ffffff,⟨[(32,0,16),(32,0,32),(32,8,16),(32,8,32)],32000,64000⟩)]
private def group14 : List Entry := batch14 ++ group15
private theorem cross14 : cross batch14 group14 = true := by decide +kernel
private theorem ok14 : Sound group14 :=
  combine (rows := batch14) (cols := group15) cross14 ok15

private def batch13 : List Entry := [
  (104,0x7fffffffffff08ffccfffffffffffffffffffe0000080000040ec0000000007ffce73035f,⟨[(32,8,-8),(32,8,0),(32,12,-8),(32,12,0)],45856,64000⟩),
  (105,0x7fffffffffff007fc01afffffffffffffffffe0000080000048fc0080000007ffef7f030d,⟨[(32,12,-8),(32,12,-4),(32,14,-8),(32,14,-4)],52784,64000⟩),
  (106,0x1fffdfffffff00ffc4fffffffffffffffffffe00000000000008c0000000007fdce7f235f,⟨[(32,12,-4),(32,12,0),(32,14,-4),(32,14,0)],52784,64000⟩),
  (107,0x3fffffffffff007fc01afffffffffffffffffe000000000004cfc00c0000007ffffff235f,⟨[(32,14,-8),(32,14,-4),(32,16,-8),(32,16,-4)],56248,64000⟩),
  (108,0x1fff9fffffff00ffc47ffffffffffffffffffe0000000000000cc0080000007ffef7f235f,⟨[(32,14,-4),(32,14,-2),(32,16,-4),(32,16,-2)],56248,64000⟩),
  (109,0xbff8fffffff00ffc4fffffffffffffffffffe00000000000008c0000000007ffcf7f6fff,⟨[(32,14,-2),(32,14,0),(32,16,-2),(32,16,0)],56248,64000⟩),
  (110,0x12bffffffffffffffffffffffffffffffffffe0000400000600000000001018000000011f,⟨[(32,0,0),(32,0,8),(32,4,0),(32,4,8)],32000,64000⟩),
  (111,0x12ffdffffffffffffffffffffffffffffffffe00000000000800000000010fd04021303ff,⟨[(32,4,0),(32,4,8),(32,8,0),(32,8,8)],38928,64000⟩)]
private def group13 : List Entry := batch13 ++ group14
private theorem cross13 : cross batch13 group13 = true := by decide +kernel
private theorem ok13 : Sound group13 :=
  combine (rows := batch13) (cols := group14) cross13 ok14

private def batch12 : List Entry := [
  (96,0x7fffffffffff00004000000c3ffffffffffffdf0003e000007fffb7d0000007fffff30000,⟨[(32,0,-24),(32,0,-16),(32,8,-24),(32,8,-16)],32000,64000⟩),
  (97,0x7fffffffffff0001c000000c3ffffffffffffff0003e040007ffffff0200007ffffff0104,⟨[(32,8,-32),(32,8,-16),(32,12,-32),(32,12,-16)],45856,64000⟩),
  (98,0x7fffffffffff0003c000000ffffffffffffffff0003e040007ffffff0200007ffffff210d,⟨[(32,12,-32),(32,12,-16),(32,16,-32),(32,16,-16)],52784,64000⟩),
  (99,0x7fffffffffff0009c4206fffffffffffffffffc00038000007ffc0480000007ffee730000,⟨[(32,0,-16),(32,0,-8),(32,8,-16),(32,8,-8)],32000,64000⟩),
  (100,0x7fffffffffff0007c00047ffffffffffffffff800038000007ffd06c0000007ffff7b0105,⟨[(32,8,-16),(32,8,-8),(32,12,-16),(32,12,-8)],45856,64000⟩),
  (101,0x7fffffffffff0027c0007fffffffffffffffff000038000007fff87d0000007ffffff235d,⟨[(32,12,-16),(32,12,-8),(32,16,-16),(32,16,-8)],52784,64000⟩),
  (102,0x7fffffffffff595fffffffffffffffffffffff00003000000408000000000074402000000,⟨[(32,0,-8),(32,0,0),(32,4,-8),(32,4,0)],32000,64000⟩),
  (103,0x7fffffffffff197ffffffffffffffffffffffe0000080000040880000000007dc4232010f,⟨[(32,4,-8),(32,4,0),(32,8,-8),(32,8,0)],38928,64000⟩)]
private def group12 : List Entry := batch12 ++ group13
private theorem cross12 : cross batch12 group12 = true := by decide +kernel
private theorem ok12 : Sound group12 :=
  combine (rows := batch12) (cols := group13) cross12 ok13

private def batch11 : List Entry := [
  (88,0x1a3b227ffffffffffffc1dc6ffdfffffe001bc00003f8000000001fff800000003ff,⟨[(32,-8,16),(32,-8,20),(32,-4,16),(32,-4,20)],0,64000⟩),
  (89,0x23b67fffffffffffffc3fd7ffffffffe0003c00003f800000000bfff80000012fff,⟨[(32,-4,16),(32,-4,20),(32,0,16),(32,0,20)],0,64000⟩),
  (90,0x200023ffffffffffffc0546ffdfffffe001fc00083f800000010bfff800000007ff,⟨[(32,-8,20),(32,-8,22),(32,-4,20),(32,-4,22)],0,64000⟩),
  (91,0x1ffffffffffffc0546ffffffffe001fc000a3f800000010bfff80000003fff,⟨[(32,-8,22),(32,-8,24),(32,-4,22),(32,-4,24)],0,64000⟩),
  (92,0x227ffffffffffffc0dc7ffffffffe0003c00003f800000010bfff80000017fff,⟨[(32,-4,20),(32,-4,24),(32,-2,20),(32,-2,24)],0,64000⟩),
  (93,0x122fffffffffffffc3fdfffffffffe0003c00003f800000010ffff80000017fff,⟨[(32,-2,20),(32,-2,24),(32,0,20),(32,0,24)],0,64000⟩),
  (94,0x27ffffffffffffc0ddfffffffffe001fc000bff8000000f7ffff800001fffff,⟨[(32,-8,24),(32,-8,32),(32,0,24),(32,0,32)],0,64000⟩),
  (95,0x7fffffffffff00000000000c3fffffffffffe1f0003f080007ffffff0000007fffffb0100,⟨[(32,0,-32),(32,0,-24),(32,8,-32),(32,8,-24)],32000,64000⟩)]
private def group11 : List Entry := batch11 ++ group12
private theorem cross11 : cross batch11 group11 = true := by decide +kernel
private theorem ok11 : Sound group11 :=
  combine (rows := batch11) (cols := group12) cross11 ok12

private def batch10 : List Entry := [
  (80,0x1e7b26fffffffffffffc1dc6ffcfffffe0003c000037800000000076f8000000007f,⟨[(32,-8,14),(32,-8,16),(32,-4,14),(32,-4,16)],0,64000⟩),
  (81,0x1e7b6ffffffffffffffc3fd7ffffffffe0003c00002780000000007ff800000003ff,⟨[(32,-4,12),(32,-4,16),(32,0,12),(32,0,16)],0,64000⟩),
  (82,0x500065e3b000ffffffffffffc00424bc7ffffe007fc003f3f8000000101fff8000000003f,⟨[(32,-16,16),(32,-16,20),(32,-12,16),(32,-12,20)],0,64000⟩),
  (83,0x1a10000ffffffffffffc00424bcfffffe007fc003fbf800000050bfff800000000ff,⟨[(32,-16,20),(32,-16,24),(32,-12,20),(32,-12,24)],0,64000⟩),
  (84,0x1e3b221ffffffffffffc05425fcfffffe003fc000a3f8000000101fff800000000ff,⟨[(32,-12,16),(32,-12,20),(32,-8,16),(32,-8,20)],0,64000⟩),
  (85,0x200000ffffffffffffc05425fcfffffe007fc000b3f8000000101fff800000001ff,⟨[(32,-12,20),(32,-12,22),(32,-8,20),(32,-8,22)],0,64000⟩),
  (86,0xffffffffffffc01425fdfffffe007fc001b3f800000010bfff800000007ff,⟨[(32,-12,22),(32,-12,24),(32,-8,22),(32,-8,24)],0,64000⟩),
  (87,0xffffffffffffc00467fffffffe007fc003fff8000000f1ffff8000001ffff,⟨[(32,-16,24),(32,-16,32),(32,-8,24),(32,-8,32)],0,64000⟩)]
private def group10 : List Entry := batch10 ++ group11
private theorem cross10 : cross batch10 group10 = true := by decide +kernel
private theorem ok10 : Sound group10 :=
  combine (rows := batch10) (cols := group11) cross10 ok11

private def batch9 : List Entry := [
  (72,0x50007feff67fffffffffffffc3d427fc3ffffe0003c000027800000000010380000000003,⟨[(32,-12,8),(32,-12,12),(32,-8,8),(32,-8,12)],0,64000⟩),
  (73,0x100067e7b267ffffffffffffc0d425fcbffffe0013c000037800000000070780000000003,⟨[(32,-12,12),(32,-12,14),(32,-8,12),(32,-8,14)],0,64000⟩),
  (74,0x25e7b223ffffffffffffc05425fcfffffe001fc00003f800000000176f8000000003f,⟨[(32,-12,14),(32,-12,16),(32,-8,14),(32,-8,16)],0,64000⟩),
  (75,0x76b7fffffffffffffffffffff7fd7ffcfffffe0000c000006800000000010180000000007,⟨[(32,-8,0),(32,-8,8),(32,0,0),(32,0,8)],0,64000⟩),
  (76,0x100077effeffffffffffffffc3fc2ffcbffffe0003c000007800000000010380000000003,⟨[(32,-8,8),(32,-8,12),(32,-6,8),(32,-6,12)],0,64000⟩),
  (77,0x67effeffffffffffffffc3fc2ffcfffffe0000c000007800000000010380000000007,⟨[(32,-6,8),(32,-6,12),(32,-4,8),(32,-4,12)],0,64000⟩),
  (78,0xe7efffffffffffffffffd7fd7ffdfffffe0000c000006800000000010f8000000003f,⟨[(32,-4,8),(32,-4,12),(32,0,8),(32,0,12)],0,64000⟩),
  (79,0x25e7b67fffffffffffffc3fc2ffcfffffe0003c000027800000000070f8000000003f,⟨[(32,-8,12),(32,-8,14),(32,-4,12),(32,-4,14)],0,64000⟩)]
private def group9 : List Entry := batch9 ++ group10
private theorem cross9 : cross batch9 group9 = true := by decide +kernel
private theorem ok9 : Sound group9 :=
  combine (rows := batch9) (cols := group10) cross9 ok10

private def batch8 : List Entry := [
  (64,0x7fffffffffff00000bcfb37ffffffffcbff9fff0003c000007cfc0000000007fc42000000,⟨[(32,-8,-16),(32,-8,-12),(32,0,-16),(32,0,-12)],0,64000⟩),
  (65,0x7fffffffffff10003fdff77fffff7ffc1ff9fff0003800000408000000000070400000000,⟨[(32,-8,-12),(32,-8,-8),(32,-4,-12),(32,-4,-8)],0,64000⟩),
  (66,0x7fffffffffff00006fdff7fffffffffcbfffffc000380000040880000000007c400000000,⟨[(32,-4,-12),(32,-4,-8),(32,0,-12),(32,0,-8)],0,64000⟩),
  (67,0x7ffffffffffffb59ffffffffffff7ffcbfffffc0003800000408000000000070400000000,⟨[(32,-8,-8),(32,-8,0),(32,0,-8),(32,0,0)],0,64000⟩),
  (68,0x7e907fffffffffffffffffffc3fc25bc1fffffe01bf000027800000000010000000000000,⟨[(32,-16,0),(32,-16,8),(32,-12,0),(32,-12,8)],0,64000⟩),
  (69,0x7e91ffffffffffffffffffffd3fc2ffc3fffff0003c000006800000000010000000000000,⟨[(32,-12,0),(32,-12,8),(32,-8,0),(32,-8,8)],0,64000⟩),
  (70,0x72007fefb667ffffffffffffc0d425bc3ffffe007fc000837800000000050380000000002,⟨[(32,-16,8),(32,-16,12),(32,-12,8),(32,-12,12)],0,64000⟩),
  (71,0x500077e7b221ffffffffffffc05424bc3ffffe007fc001a3f800000000176f80000000003,⟨[(32,-16,12),(32,-16,16),(32,-12,12),(32,-12,16)],0,64000⟩)]
private def group8 : List Entry := batch8 ++ group9
private theorem cross8 : cross batch8 group8 = true := by decide +kernel
private theorem ok8 : Sound group8 :=
  combine (rows := batch8) (cols := group9) cross8 ok9

private def batch7 : List Entry := [
  (56,0x7fffffffffff00000047933ffffffffcbff9fff0003e000007ffc0480000007ffc6200000,⟨[(32,-4,-20),(32,-4,-16),(32,0,-20),(32,0,-16)],0,64000⟩),
  (57,0x7fffffffffffd8003fcf91117ffd3ffc1b78c7ff803fc00007ec800000000070000000000,⟨[(32,-16,-16),(32,-16,-12),(32,-12,-16),(32,-12,-12)],0,64000⟩),
  (58,0x7ffffffffffff9003fdfb333f7fd3ffc1b78dfff003d00000608000000000040000000000,⟨[(32,-16,-12),(32,-16,-8),(32,-12,-12),(32,-12,-8)],0,64000⟩),
  (59,0x7fffffffffff10002fcfb133ffff7ffc1f78dffc003e000007ec80000000007c400000000,⟨[(32,-12,-16),(32,-12,-12),(32,-8,-16),(32,-8,-12)],0,64000⟩),
  (60,0x7fffffffffffd8003fdff337fffd3ffc1ff8fff0003c00000408000000000050000000000,⟨[(32,-12,-12),(32,-12,-8),(32,-8,-12),(32,-8,-8)],0,64000⟩),
  (61,0x7fffffffffffff483ffffffff7fc2ffc1b79fffc02fc00006400000000000000000000000,⟨[(32,-16,-8),(32,-16,0),(32,-12,-8),(32,-12,0)],0,64000⟩),
  (62,0x7ffffffffffff9003ffff77ff7fd3ffc1ff9fff0003800000400000000000000000000000,⟨[(32,-12,-8),(32,-12,-4),(32,-8,-8),(32,-8,-4)],0,64000⟩),
  (63,0x7fb3ffffffffff48ffffffffd7fc3ffc1ffbffc0007000000000000000000000000000000,⟨[(32,-12,-4),(32,-12,0),(32,-8,-4),(32,-8,0)],0,64000⟩)]
private def group7 : List Entry := batch7 ++ group8
private theorem cross7 : cross batch7 group7 = true := by decide +kernel
private theorem ok7 : Sound group7 :=
  combine (rows := batch7) (cols := group8) cross7 ok8

private def batch6 : List Entry := [
  (48,0x7fffffffffffd0002bc590003fff3ffc1b78c1ff803fe00007ffe0000000007c400000000,⟨[(32,-16,-20),(32,-16,-16),(32,-12,-20),(32,-12,-16)],0,64000⟩),
  (49,0x7fffffffffff0000004000003fff7ffc1f78c1fe003fc00007fff0480000007ffc2000000,⟨[(32,-12,-24),(32,-12,-20),(32,-10,-24),(32,-10,-20)],0,64000⟩),
  (50,0x7fffffffffff0000004000003ffffffc1f78c7fc003f800007fff0480000007ffc2000000,⟨[(32,-10,-24),(32,-10,-20),(32,-8,-24),(32,-8,-20)],0,64000⟩),
  (51,0x7fffffffffff000003c591117fff7ffc1f78c7fc003f800007ffe0000000007fc00000000,⟨[(32,-12,-20),(32,-12,-16),(32,-8,-20),(32,-8,-16)],0,64000⟩),
  (52,0x7fffffffffff000000000011ffffffffbff9dffc003f8c0007ffffff0000007ffff720000,⟨[(32,-8,-32),(32,-8,-24),(32,0,-32),(32,0,-24)],0,64000⟩),
  (53,0x7fffffffffff0000004000117ffffffc9ff8d7fc003f000007fff8680000007ffc6000000,⟨[(32,-8,-24),(32,-8,-20),(32,-4,-24),(32,-4,-20)],0,64000⟩),
  (54,0x7fffffffffff000000001113fffffffebff9fff0003e000007fff86c0000007ffee200000,⟨[(32,-4,-24),(32,-4,-20),(32,0,-24),(32,0,-20)],0,64000⟩),
  (55,0x7fffffffffff000001459113fffffffc9ff9dffc003e000007ffc0000000007fcc2000000,⟨[(32,-8,-20),(32,-8,-16),(32,-4,-20),(32,-4,-16)],0,64000⟩)]
private def group6 : List Entry := batch6 ++ group7
private theorem cross6 : cross batch6 group6 = true := by decide +kernel
private theorem ok6 : Sound group6 :=
  combine (rows := batch6) (cols := group7) cross6 ok7

private def batch5 : List Entry := [
  (40,0x700075e10000ffffffffffffc00000047fffffffffe5fbfff8000000f1bfff800000017ff,⟨[(32,-32,24),(32,-32,32),(32,-24,24),(32,-24,32)],0,64000⟩),
  (41,0x500021a00000ffffffffffffc000009cfffffe0fffc5f3fff8000000f0bfff800000007ff,⟨[(32,-24,24),(32,-24,28),(32,-16,24),(32,-16,28)],0,64000⟩),
  (42,0x400000000000ffffffffffffc00000bcfffffe0fffc5fbfff8000000f1ffff80000005fff,⟨[(32,-24,28),(32,-24,32),(32,-16,28),(32,-16,32)],0,64000⟩),
  (43,0x7fffffffffff0000000000003ffffffc1f7801ff803ffc0007fffffc0000007ffee000000,⟨[(32,-16,-32),(32,-16,-24),(32,-12,-32),(32,-12,-24)],0,64000⟩),
  (44,0x7fffffffffff0000000000003ffffffc9ff8c1ff803ffc0007fffffc0000007fffe200000,⟨[(32,-12,-32),(32,-12,-28),(32,-8,-32),(32,-8,-28)],0,64000⟩),
  (45,0x7fffffffffff0000000000003ffffffc9f78c1ff803fe80007ffff7c0000007ffee000000,⟨[(32,-12,-28),(32,-12,-26),(32,-8,-28),(32,-8,-26)],0,64000⟩),
  (46,0x7fffffffffff0000000000003ffffffc1f78c1ff003fc80007fffc680000007ffc2000000,⟨[(32,-12,-26),(32,-12,-24),(32,-8,-26),(32,-8,-24)],0,64000⟩),
  (47,0x7fffffffffff0000014100003fff7ffc1b7881ff803ff80007fffc480000007fc00000000,⟨[(32,-16,-24),(32,-16,-20),(32,-12,-24),(32,-12,-20)],0,64000⟩)]
private def group5 : List Entry := batch5 ++ group6
private theorem cross5 : cross batch5 group5 = true := by decide +kernel
private theorem ok5 : Sound group5 :=
  combine (rows := batch5) (cols := group6) cross5 ok6

private def batch4 : List Entry := [
  (32,0x700077efb220ffffffffffffc000000c1bfffe0fffc043f3f800000000176780000000003,⟨[(32,-20,12),(32,-20,16),(32,-18,12),(32,-18,16)],0,64000⟩),
  (33,0x500077e7b220ffffffffffffc000049c3ffffe037fc003b3f800000000176780000000003,⟨[(32,-18,12),(32,-18,16),(32,-16,12),(32,-16,16)],0,64000⟩),
  (34,0x76007fefa000ffffffffffffc00000003bfffffffff5fbfff8000000f09fff800000000bf,⟨[(32,-32,16),(32,-32,24),(32,-24,16),(32,-24,24)],0,64000⟩),
  (35,0x700077e7a000ffffffffffffc00000043bffffffffc5f3fbf8000000101fef80000000033,⟨[(32,-24,16),(32,-24,20),(32,-20,16),(32,-20,20)],0,64000⟩),
  (36,0x500065e7a000ffffffffffffc000000c3ffffe0fffc043fbf8000000101fef80000000033,⟨[(32,-20,16),(32,-20,20),(32,-18,16),(32,-18,20)],0,64000⟩),
  (37,0x500065e7a000ffffffffffffc000009c3ffffe037fc003f3f8000000101fef8000000003f,⟨[(32,-18,16),(32,-18,20),(32,-16,16),(32,-16,20)],0,64000⟩),
  (38,0x500065e30000ffffffffffffc00000043ffffeffffc5f3fff8000000509fff800000000ff,⟨[(32,-24,20),(32,-24,24),(32,-20,20),(32,-20,24)],0,64000⟩),
  (39,0x500021e10000ffffffffffffc000009c7ffffe03ffc0c3fbf8000000509fff800000000ff,⟨[(32,-20,20),(32,-20,24),(32,-16,20),(32,-16,24)],0,64000⟩)]
private def group4 : List Entry := batch4 ++ group5
private theorem cross4 : cross batch4 group4 = true := by decide +kernel
private theorem ok4 : Sound group4 :=
  combine (rows := batch4) (cols := group5) cross4 ok5

private def batch3 : List Entry := [
  (24,0x7e807ffffeeffffcffffffffc0d4249c1b7bffffffe003a37800000000010000000000000,⟨[(32,-20,4),(32,-20,8),(32,-16,4),(32,-16,8)],0,64000⟩),
  (25,0x7e807ffff620ffffffffffffc0000000037ffffffffdfbfff8000000101f6780000000003,⟨[(32,-32,8),(32,-32,16),(32,-24,8),(32,-24,16)],0,64000⟩),
  (26,0x7e007fffb621ffffffffffffc00000001b7bffffffe5e3f3f800000000170380000000000,⟨[(32,-24,8),(32,-24,12),(32,-20,8),(32,-20,12)],0,64000⟩),
  (27,0x76007fffb663ffffffffffffc04000041b7fffefffc043f3f800000000050380000000000,⟨[(32,-20,8),(32,-20,12),(32,-18,8),(32,-18,12)],0,64000⟩),
  (28,0x72007fffb663ffffffffffffc054249c1bffff027fc000837800000000010100000000000,⟨[(32,-18,8),(32,-18,10),(32,-16,8),(32,-16,10)],0,64000⟩),
  (29,0x72007fefb221ffffffffffffc040249c1bfffe037fc001a3f800000000050380000000002,⟨[(32,-18,10),(32,-18,12),(32,-16,10),(32,-16,12)],0,64000⟩),
  (30,0x72007fefb200ffffffffffffc00000001b7fffffffc5f3fbf8000000101f6780000000003,⟨[(32,-24,12),(32,-24,16),(32,-22,12),(32,-22,16)],0,64000⟩),
  (31,0x72007fefb220ffffffffffffc00000041bffffffffc0e3f3f8000000001f6780000000003,⟨[(32,-22,12),(32,-22,16),(32,-20,12),(32,-20,16)],0,64000⟩)]
private def group3 : List Entry := batch3 ++ group4
private theorem cross3 : cross batch3 group3 = true := by decide +kernel
private theorem ok3 : Sound group3 :=
  combine (rows := batch3) (cols := group4) cross3 ok4

private def batch2 : List Entry := [
  (16,0x7ff3ffffffffffc03ffff73143fc2400000003fffffffbf3ff28000000000000000000000,⟨[(32,-32,-8),(32,-32,-4),(32,-24,-8),(32,-24,-4)],0,64000⟩),
  (17,0x7ff17fffffffffc83fffff73c3d4200000004ffffffffbfbfc00000000010000000000000,⟨[(32,-32,-4),(32,-32,0),(32,-24,-4),(32,-24,0)],0,64000⟩),
  (18,0x7ffbffffffffff403ffff773d3fc25bc1b78dfffffffe3e26400000000000000000000000,⟨[(32,-24,-8),(32,-24,-4),(32,-16,-8),(32,-16,-4)],0,64000⟩),
  (19,0x7fb1ffffffffffc83fffffffc3fc259c1b78fffffffde3e36c00000000000000000000000,⟨[(32,-24,-4),(32,-24,0),(32,-16,-4),(32,-16,0)],0,64000⟩),
  (20,0x7f907ffffeeffff8bfffffffc0d400000008fffffffffbfbfc00000000010000000000000,⟨[(32,-32,0),(32,-32,4),(32,-24,0),(32,-24,4)],0,64000⟩),
  (21,0x7f807ffffe63fff8ffffffffc04000000019fffffffff3fbf800000000150100000000000,⟨[(32,-32,4),(32,-32,8),(32,-24,4),(32,-24,8)],0,64000⟩),
  (22,0x7f907ffffffffff8ffffffffc1d424000b7bfffffffde3f3f800000000010000000000000,⟨[(32,-24,0),(32,-24,8),(32,-20,0),(32,-20,8)],0,64000⟩),
  (23,0x7e907fffffffffd8ffffffffc3f4249c1b79fffffffc00827800000000000000000000000,⟨[(32,-20,0),(32,-20,4),(32,-16,0),(32,-16,4)],0,64000⟩)]
private def group2 : List Entry := batch2 ++ group3
private theorem cross2 : cross batch2 group2 = true := by decide +kernel
private theorem ok2 : Sound group2 :=
  combine (rows := batch2) (cols := group3) cross2 ok3

private def batch1 : List Entry := [
  (8,0x7fffffffffffff403ffff31037fc2498000001fffffffffb6ffe200000000070000000000,⟨[(32,-32,-16),(32,-32,-8),(32,-24,-16),(32,-24,-8)],0,64000⟩),
  (9,0x7ffffffffffff9003fdf911037fc2dbc100001fffffffbf207fc200000000070000000000,⟨[(32,-24,-16),(32,-24,-12),(32,-20,-16),(32,-20,-12)],0,64000⟩),
  (10,0x7fffffffffffd8003fcf91003ffd3ffc1b6001fff03fe20007ec000000000070000000000,⟨[(32,-20,-16),(32,-20,-14),(32,-16,-16),(32,-16,-14)],0,64000⟩),
  (11,0x7ffffffffffff8003fdf911037fc2dbc1a0001fff03fe20007a8000000000040000000000,⟨[(32,-20,-14),(32,-20,-12),(32,-18,-14),(32,-18,-12)],0,64000⟩),
  (12,0x7fffffffffffd8003fcf911037fc2fbc1b7001ffe03fc0000788000000000050000000000,⟨[(32,-18,-14),(32,-18,-12),(32,-16,-14),(32,-16,-12)],0,64000⟩),
  (13,0x7fffffffffffff003fffb31153fc259c000001fffffff3c247a8000000000000000000000,⟨[(32,-24,-12),(32,-24,-8),(32,-20,-12),(32,-20,-8)],0,64000⟩),
  (14,0x7ffffffffffff9003fdfb11177fc2fbc1b7803fffaffe2000708000000000040000000000,⟨[(32,-20,-12),(32,-20,-10),(32,-16,-12),(32,-16,-10)],0,64000⟩),
  (15,0x7ffffffffffffb003fffb33157fc2dbc1b78c7fffaffc0000408000000000000000000000,⟨[(32,-20,-10),(32,-20,-8),(32,-16,-10),(32,-16,-8)],0,64000⟩)]
private def group1 : List Entry := batch1 ++ group2
private theorem cross1 : cross batch1 group1 = true := by decide +kernel
private theorem ok1 : Sound group1 :=
  combine (rows := batch1) (cols := group2) cross1 ok2

private def batch0 : List Entry := [
  (0,0x7ffffffffffff8003bc100003fff3ffc100001fffffffffb47fffff80000007ffc2000000,⟨[(32,-32,-32),(32,-32,-24),(32,-24,-32),(32,-24,-24)],0,64000⟩),
  (1,0x7fffffffffffd000034000003fff7ffc1b4001fffc3fffd807fffffc0000007ffe2000000,⟨[(32,-24,-32),(32,-24,-24),(32,-16,-32),(32,-16,-24)],0,64000⟩),
  (2,0x7ffffffffffffb003fdf90003ffc2598000001fffffffffb67fffec00000007e400000000,⟨[(32,-32,-24),(32,-32,-16),(32,-28,-24),(32,-28,-16)],0,64000⟩),
  (3,0x7ffffffffffff9003fcf90003ffd2fbc000001fffffffffa47fffc400000007e400000000,⟨[(32,-28,-24),(32,-28,-16),(32,-24,-24),(32,-24,-16)],0,64000⟩),
  (4,0x7fffffffffffd0002bc500003ffd3ffc180001ffffbfffd207fffc400000007fc00000000,⟨[(32,-24,-24),(32,-24,-20),(32,-20,-24),(32,-20,-20)],0,64000⟩),
  (5,0x7fffffffffffd00003c100003fff3ffc1b4001ffe03ffa0007fffc400000007fc00000000,⟨[(32,-20,-24),(32,-20,-20),(32,-16,-24),(32,-16,-20)],0,64000⟩),
  (6,0x7ffffffffffff8003fcf90003ffd2fbc180001fffffffbd207ffb0000000007c000000000,⟨[(32,-24,-20),(32,-24,-16),(32,-20,-20),(32,-20,-16)],0,64000⟩),
  (7,0x7fffffffffffd0002bcf90003ffd3ffc1b4001fff03ffa0007ffa0000000007c400000000,⟨[(32,-20,-20),(32,-20,-16),(32,-16,-20),(32,-16,-16)],0,64000⟩)]
private def group0 : List Entry := batch0 ++ group1
private theorem cross0 : cross batch0 group0 = true := by decide +kernel
private theorem ok0 : Sound group0 :=
  combine (rows := batch0) (cols := group1) cross0 ok1

private theorem partition_eq : group0.map (fun a => a.2.2) = regions false cuts := by decide +kernel
private theorem assigned : group0.all (fitsGraph graph) = true := by decide +kernel

theorem limit : Limit false := certify ok0 partition_eq assigned capacity

end EpsNets3D.Transversals.GreedyCap.Single
