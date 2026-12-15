module

public import EpsNetsAnalysis.Transversals.Remaining.RegionGraph
public import EpsNetsAnalysis.Transversals.Remaining.BothGraph

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap.Mutual
set_option maxRecDepth 32000
set_option exponentiation.threshold 512
set_option maxHeartbeats 24000000

-- 树中记录切分轴、切点和叶子上的可选长度界。四个初始面的覆盖由通用引理保证。
private def cuts : Scheme := ((.cut 1 0
   (.cut 1 (-16)
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 (-24)
   (.cut 2 (-24)
   (.cut 1 (-28)
   (.finish 55426)
   (.finish 53217))
   (.finish 51225))
   (.cut 2 (-24)
   (.cut 1 (-20)
   (.cut 1 (-22)
   (.cut 2 (-28)
   (.finish 51225)
   (.cut 1 (-23)
   (.finish 48827)
   (.finish 48343)))
   (.cut 2 (-28)
   (.finish 50319)
   (.finish 47875)))
   (.cut 2 (-28)
   (.finish 49478)
   (.cut 2 (-26)
   (.finish 46990)
   (.finish 45826))))
   (.cut 1 (-20)
   (.finish 46648)
   (.finish 44722))))
   (.cut 2 (-8)
   (.cut 1 (-24)
   (.finish 48000)
   (.cut 2 (-12)
   (.finish 43082)
   (.finish 41762)))
   (.finish 45957)))
   (.cut 2 16
   (.cut 2 8
   (.cut 1 (-24)
   (.finish 45957)
   (.finish 40793))
   (.cut 2 12
   (.finish 46819)
   (.finish 48000)))
   (.cut 1 (-24)
   (.cut 2 24
   (.finish 51225)
   (.cut 1 (-28)
   (.finish 55426)
   (.cut 2 28
   (.cut 2 26
   (.finish 49840)
   (.finish 50912))
   (.finish 53217))))
   (.cut 2 24
   (.cut 1 (-20)
   (.cut 2 20
   (.finish 44722)
   (.finish 46648))
   (.finish 44722))
   (.cut 2 28
   (.cut 1 (-20)
   (.cut 1 (-22)
   (.cut 1 (-23)
   (.cut 2 26
   (.finish 47708)
   (.finish 48827))
   (.finish 48343))
   (.finish 47875))
   (.cut 2 26
   (.finish 45826)
   (.finish 46990)))
   (.finish 51225))))))
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 (-8)
   (.cut 1 (-12)
   (.cut 2 (-24)
   (.cut 2 (-28)
   (.finish 48000)
   (.finish 45432))
   (.cut 2 (-20)
   (.cut 2 (-22)
   (.cut 1 (-14)
   (.cut 1 (-15)
   (.finish 43082)
   (.finish 42721))
   (.finish 42380))
   (.cut 2 (-21)
   (.cut 1 (-14)
   (.cut 1 (-15)
   (.finish 42000)
   (.finish 41630))
   (.finish 41280))
   (.cut 1 (-14)
   (.finish 41485)
   (.finish 40756))))
   (.cut 1 (-14)
   (.finish 40988)
   (.cut 2 (-18)
   (.cut 1 (-13)
   (.finish 40250)
   (.finish 39913))
   (.cut 2 (-17)
   (.finish 39294)
   (.finish 38846))))))
   (.cut 2 (-24)
   (.finish 46819)
   (.cut 2 (-20)
   (.finish 41762)
   (.cut 2 (-18)
   (.finish 39598)
   (.finish 38627)))))
   (.cut 1 (-4)
   (.finish 45957)
   (.finish 45432)))
   (.cut 2 (-8)
   (.cut 1 (-8)
   (.cut 2 (-12)
   (.cut 2 (-14)
   (.cut 1 (-12)
   (.cut 1 (-14)
   (.finish 39192)
   (.finish 38419))
   (.cut 1 (-10)
   (.finish 37736)
   (.finish 37149)))
   (.cut 1 (-12)
   (.finish 38419)
   (.finish 36933)))
   (.finish 37736))
   (.cut 2 (-12)
   (.cut 1 (-4)
   (.cut 1 (-6)
   (.finish 36661)
   (.finish 36277))
   (.finish 36000))
   (.cut 1 (-4)
   (.finish 35100)
   (.cut 1 (-2)
   (.cut 2 (-10)
   (.cut 2 (-11)
   (.finish 34410)
   (.finish 34074))
   (.finish 33764))
   (.finish 34235)))))
   (.cut 1 (-8)
   (.finish 36661)
   (.cut 2 (-4)
   (.cut 1 (-4)
   (.finish 33942)
   (.finish 33227))
   (.finish 33227)))))
   (.cut 2 16
   (.cut 1 (-8)
   (.cut 2 8
   (.finish 36661)
   (.cut 2 12
   (.finish 37736)
   (.cut 1 (-12)
   (.finish 39192)
   (.cut 1 (-10)
   (.finish 37736)
   (.finish 37149)))))
   (.cut 2 8
   (.cut 2 4
   (.finish 33227)
   (.cut 1 (-4)
   (.finish 33942)
   (.cut 2 6
   (.finish 32803)
   (.finish 33227))))
   (.cut 2 12
   (.cut 1 (-4)
   (.finish 35100)
   (.cut 1 (-2)
   (.finish 34410)
   (.finish 34235)))
   (.cut 1 (-4)
   (.cut 1 (-6)
   (.finish 36661)
   (.finish 36277))
   (.finish 36000)))))
   (.cut 1 (-8)
   (.cut 2 24
   (.cut 1 (-12)
   (.cut 2 20
   (.cut 2 18
   (.finish 40050)
   (.cut 1 (-14)
   (.finish 40988)
   (.cut 1 (-13)
   (.finish 40250)
   (.cut 2 19
   (.finish 39421)
   (.finish 39913)))))
   (.cut 2 22
   (.cut 2 21
   (.cut 1 (-14)
   (.finish 41485)
   (.finish 40756))
   (.finish 42000))
   (.cut 1 (-14)
   (.cut 1 (-15)
   (.finish 43082)
   (.finish 42721))
   (.finish 42380))))
   (.cut 2 20
   (.cut 2 18
   (.cut 1 (-10)
   (.cut 2 17
   (.finish 38171)
   (.finish 38627))
   (.finish 38053))
   (.finish 39598))
   (.finish 41762)))
   (.cut 2 28
   (.finish 45432)
   (.finish 48000)))
   (.cut 2 24
   (.cut 1 (-4)
   (.finish 40793)
   (.finish 40200))
   (.finish 45957))))))
   (.cut 1 16
   (.cut 2 0
   (.cut 2 (-16)
   (.cut 1 8
   (.cut 1 4
   (.finish 45432)
   (.finish 45957))
   (.cut 2 (-24)
   (.cut 1 12
   (.finish 46819)
   (.finish 48000))
   (.finish 43082)))
   (.cut 1 8
   (.cut 1 4
   (.cut 2 (-8)
   (.cut 2 (-12)
   (.finish 36000)
   (.finish 34410))
   (.cut 1 2
   (.cut 2 (-4)
   (.cut 2 (-6)
   (.finish 33046)
   (.finish 32620))
   (.cut 1 1
   (.finish 32265)
   (.finish 32311)))
   (.finish 33227)))
   (.finish 36661))
   (.finish 39192)))
   (.cut 2 16
   (.cut 1 8
   (.cut 1 4
   (.cut 2 8
   (.cut 1 2
   (.cut 2 4
   (.cut 2 2
   (.finish 32125)
   (.finish 32311))
   (.cut 2 6
   (.finish 32620)
   (.finish 33046)))
   (.finish 33227))
   (.cut 2 12
   (.finish 34410)
   (.finish 36000)))
   (.finish 36661))
   (.finish 39192))
   (.cut 1 8
   (.finish 45957)
   (.cut 2 24
   (.finish 43082)
   (.cut 1 12
   (.finish 46819)
   (.finish 48000))))))
   (.cut 2 0
   (.cut 2 (-16)
   (.finish 55426)
   (.finish 48000))
   (.cut 2 16
   (.finish 48000)
   (.finish 55426))))),
  (.cut 2 0
   (.cut 2 (-16)
   (.cut 0 16
   (.cut 2 (-24)
   (.cut 0 8
   (.cut 0 4
   (.cut 2 (-28)
   (.finish 45432)
   (.finish 42709))
   (.cut 2 (-28)
   (.finish 45957)
   (.cut 0 6
   (.finish 42942)
   (.finish 43267))))
   (.finish 48000))
   (.cut 0 8
   (.cut 2 (-20)
   (.cut 0 4
   (.cut 0 2
   (.finish 40050)
   (.finish 40200))
   (.finish 40793))
   (.cut 0 4
   (.cut 0 2
   (.finish 37789)
   (.finish 37948))
   (.finish 38575)))
   (.finish 43082)))
   (.finish 55426))
   (.cut 0 16
   (.cut 2 (-8)
   (.cut 2 (-12)
   (.cut 2 (-14)
   (.cut 0 8
   (.finish 36661)
   (.finish 39192))
   (.finish 38419))
   (.cut 2 (-10)
   (.finish 37736)
   (.finish 37149)))
   (.cut 2 (-4)
   (.cut 2 (-6)
   (.cut 0 8
   (.finish 33942)
   (.finish 36661))
   (.finish 36277))
   (.cut 2 (-2)
   (.cut 0 8
   (.finish 33227)
   (.finish 36000))
   (.cut 0 8
   (.cut 0 4
   (.finish 32311)
   (.finish 33046))
   (.finish 35833)))))
   (.cut 2 (-8)
   (.finish 48000)
   (.cut 0 24
   (.finish 40793)
   (.cut 2 (-4)
   (.finish 45957)
   (.finish 45432))))))
   (.cut 2 16
   (.cut 0 16
   (.cut 2 8
   (.cut 2 4
   (.cut 2 2
   (.cut 0 8
   (.cut 0 4
   (.finish 32311)
   (.finish 33046))
   (.finish 35833))
   (.finish 36000))
   (.cut 2 6
   (.finish 36277)
   (.finish 36661)))
   (.cut 2 12
   (.cut 2 10
   (.cut 0 8
   (.finish 34468)
   (.finish 37149))
   (.cut 0 8
   (.finish 35100)
   (.finish 37736)))
   (.cut 0 8
   (.finish 36661)
   (.finish 39192))))
   (.cut 2 8
   (.cut 0 24
   (.finish 40793)
   (.cut 2 4
   (.finish 45432)
   (.finish 45957)))
   (.finish 48000)))
   (.cut 0 16
   (.cut 2 24
   (.cut 2 20
   (.cut 2 18
   (.cut 0 8
   (.finish 37577)
   (.finish 40050))
   (.cut 0 8
   (.finish 38575)
   (.finish 40988)))
   (.cut 2 22
   (.finish 42000)
   (.finish 43082)))
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.finish 45300)
   (.finish 45432))
   (.cut 0 6
   (.finish 45651)
   (.finish 45957)))
   (.finish 48000)))
   (.finish 55426)))),
  (.cut 0 16
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 0 8
   (.cut 0 4
   (.cut 1 (-28)
   (.finish 45432)
   (.finish 42709))
   (.finish 45957))
   (.cut 0 12
   (.finish 46819)
   (.cut 0 14
   (.finish 47371)
   (.finish 48000))))
   (.cut 0 8
   (.cut 0 4
   (.finish 40200)
   (.finish 40793))
   (.cut 1 (-20)
   (.cut 0 12
   (.finish 41762)
   (.finish 43082))
   (.finish 40988))))
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.finish 35833)
   (.finish 36000))
   (.finish 36661))
   (.cut 0 12
   (.finish 37736)
   (.finish 39192))))
   (.cut 1 16
   (.cut 0 8
   (.cut 1 8
   (.cut 0 4
   (.cut 0 2
   (.cut 1 4
   (.finish 32311)
   (.finish 33046))
   (.cut 1 4
   (.cut 0 3
   (.finish 32389)
   (.finish 32497))
   (.finish 33227)))
   (.cut 0 6
   (.cut 1 4
   (.finish 32803)
   (.cut 1 6
   (.cut 0 5
   (.finish 32940)
   (.finish 33106))
   (.finish 33527)))
   (.cut 0 7
   (.cut 1 4
   (.finish 33000)
   (.cut 1 6
   (.finish 33302)
   (.finish 33720)))
   (.cut 1 4
   (.finish 33227)
   (.finish 33942)))))
   (.cut 0 4
   (.finish 36000)
   (.finish 36661)))
   (.cut 1 8
   (.cut 0 12
   (.cut 1 4
   (.finish 34410)
   (.cut 0 10
   (.finish 34468)
   (.finish 35100)))
   (.cut 1 4
   (.finish 36000)
   (.finish 36661)))
   (.cut 0 12
   (.cut 1 12
   (.cut 0 10
   (.finish 35609)
   (.cut 0 11
   (.finish 35903)
   (.finish 36222)))
   (.finish 37736))
   (.cut 1 12
   (.finish 37736)
   (.finish 39192)))))
   (.cut 0 8
   (.finish 45957)
   (.finish 48000))))
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 1 (-28)
   (.cut 1 (-30)
   (.finish 55426)
   (.cut 0 24
   (.finish 50000)
   (.finish 54296)))
   (.cut 0 24
   (.cut 1 (-26)
   (.finish 48827)
   (.cut 0 20
   (.finish 45826)
   (.finish 47708)))
   (.finish 53217)))
   (.cut 0 24
   (.finish 46648)
   (.finish 51225)))
   (.cut 1 (-8)
   (.finish 48000)
   (.finish 45957)))
   (.cut 1 16
   (.cut 1 8
   (.finish 45957)
   (.cut 1 12
   (.finish 46819)
   (.cut 0 24
   (.cut 1 14
   (.finish 42380)
   (.cut 0 20
   (.finish 40988)
   (.finish 43082)))
   (.finish 48000))))
   (.cut 1 24
   (.cut 0 24
   (.cut 0 20
   (.finish 44722)
   (.finish 46648))
   (.finish 51225))
   (.finish 55426))))),
  (.cut 0 16
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 0 8
   (.cut 0 4
   (.cut 1 (-28)
   (.finish 45432)
   (.finish 42709))
   (.cut 0 6
   (.finish 45651)
   (.finish 45957)))
   (.cut 0 12
   (.finish 46819)
   (.cut 0 14
   (.finish 47371)
   (.finish 48000))))
   (.cut 0 8
   (.cut 0 4
   (.finish 40200)
   (.finish 40793))
   (.cut 0 12
   (.finish 41762)
   (.finish 43082))))
   (.cut 0 8
   (.cut 0 4
   (.cut 0 2
   (.finish 35833)
   (.finish 36000))
   (.cut 0 6
   (.finish 36277)
   (.finish 36661)))
   (.cut 0 12
   (.finish 37736)
   (.finish 39192))))
   (.cut 1 16
   (.cut 0 8
   (.cut 0 4
   (.cut 1 8
   (.cut 0 2
   (.cut 1 4
   (.finish 32311)
   (.finish 33046))
   (.cut 1 4
   (.cut 0 3
   (.finish 32389)
   (.cut 1 2
   (.finish 32311)
   (.finish 32497)))
   (.finish 33227)))
   (.finish 36000))
   (.cut 1 8
   (.cut 0 6
   (.cut 1 4
   (.finish 32803)
   (.cut 1 6
   (.cut 0 5
   (.finish 32940)
   (.finish 33106))
   (.finish 33527)))
   (.cut 0 7
   (.finish 33720)
   (.finish 33942)))
   (.finish 36661)))
   (.cut 1 8
   (.cut 0 12
   (.cut 0 10
   (.finish 34468)
   (.finish 35100))
   (.cut 1 4
   (.finish 36000)
   (.finish 36661)))
   (.cut 0 12
   (.cut 1 12
   (.cut 1 10
   (.cut 0 10
   (.finish 34986)
   (.cut 0 11
   (.finish 35285)
   (.finish 35609)))
   (.finish 36222))
   (.finish 37736))
   (.cut 1 12
   (.cut 1 10
   (.finish 37149)
   (.cut 0 14
   (.finish 36933)
   (.finish 37736)))
   (.finish 39192)))))
   (.cut 0 8
   (.finish 45957)
   (.finish 48000))))
   (.cut 1 0
   (.cut 1 (-16)
   (.cut 1 (-24)
   (.cut 0 24
   (.cut 1 (-28)
   (.cut 1 (-30)
   (.finish 51225)
   (.finish 50000))
   (.cut 1 (-26)
   (.finish 48827)
   (.cut 0 20
   (.finish 45826)
   (.finish 47708))))
   (.cut 1 (-28)
   (.cut 0 28
   (.finish 53217)
   (.finish 55426))
   (.finish 53217)))
   (.finish 51225))
   (.cut 1 (-8)
   (.finish 48000)
   (.cut 1 (-4)
   (.finish 45957)
   (.finish 45432))))
   (.cut 1 16
   (.cut 1 8
   (.cut 0 24
   (.finish 40793)
   (.finish 45957))
   (.cut 0 24
   (.cut 1 12
   (.finish 41762)
   (.cut 1 14
   (.finish 42380)
   (.cut 0 20
   (.finish 40988)
   (.finish 43082))))
   (.finish 48000)))
   (.cut 1 24
   (.cut 0 24
   (.cut 0 20
   (.finish 44722)
   (.finish 46648))
   (.finish 51225))
   (.finish 55426))))))

-- 逐行核对格子的角点、参数区间、图编号和邻居。允许多保留相容边。

private def batch35 : List Entry := [
  (280,0x2700000081ffffffffffff1fffffffffffff00ff000000023ffffffffff0047fffff,⟨[(24,8,32),(24,16,32),(32,8,32),(32,16,32)],37856,48000⟩)]
private def group35 : List Entry := batch35 ++ []
private theorem cross35 : cross batch35 group35 = true := by decide +kernel
private theorem ok35 : Sound group35 :=
  combine (rows := batch35) (cols := []) cross35 empty

private def batch34 : List Entry := [
  (272,0x1fffffffffff800003fffffffff1fff0000000a1ffffffffff00001ffff,⟨[(16,-24,32),(16,-16,32),(32,-24,32),(32,-16,32)],0,51225⟩),
  (273,0x1fffffffffff8029affffffffff07ff000000021ffffffffff00007ffff,⟨[(16,-16,32),(16,-8,32),(32,-16,32),(32,-8,32)],0,48000⟩),
  (274,0x1fffffffffff83affffffffffff03ff000000021ffffffffff00007ffff,⟨[(16,-8,32),(16,-4,32),(32,-8,32),(32,-4,32)],2136,45957⟩),
  (275,0x1fffffffffff8dfffffffffffff03ff000000021ffffffffff0000fffff,⟨[(16,-4,32),(16,0,32),(32,-4,32),(32,0,32)],9068,45432⟩),
  (276,0x1ffffffffffff9fffffffffffff03ff000000063ffffffffff0003fffff,⟨[(16,0,32),(16,8,32),(24,0,32),(24,8,32)],16000,40793⟩),
  (277,0x21ffffffffffff1fffffffffffff00ff000000001ffffffffff0001fffff,⟨[(24,0,32),(24,8,32),(32,0,32),(32,8,32)],24000,45957⟩),
  (278,0x100000001fffffffffffe1fffffffffffff03ff0000000e7ffffffffff0047fffff,⟨[(16,8,32),(16,12,32),(24,8,32),(24,12,32)],29856,41762⟩),
  (279,0x2300000001fffffffffffe1fffffffffffff03ff0000000e7ffffffffff01dffffff,⟨[(16,12,32),(16,14,32),(24,12,32),(24,14,32)],36784,42380⟩)]
private def group34 : List Entry := batch34 ++ group35
private theorem cross34 : cross batch34 group34 = true := by decide +kernel
private theorem ok34 : Sound group34 :=
  combine (rows := batch34) (cols := group35) cross34 ok35

private def batch33 : List Entry := [
  (264,0x1c00080000001fffffffffff8000000082fffffffff0000009e1ffffffffff00001ffff,⟨[(16,-32,32),(16,-30,32),(24,-32,32),(24,-30,32)],0,48000⟩),
  (265,0x1800000000001fffffffffff8000000087fffff7fff0000009a1ffffffffff00001ffff,⟨[(16,-30,32),(16,-28,32),(24,-30,32),(24,-28,32)],0,48000⟩),
  (266,0x1000000000001fffffffffff8000000087fffff5fff0000001a1ffffffffff00001ffff,⟨[(16,-28,32),(16,-26,32),(24,-28,32),(24,-26,32)],0,48000⟩),
  (267,0x1fffffffffff8000000197fffff1fff0000001a1ffffffffff00001ffff,⟨[(16,-26,32),(16,-24,32),(20,-26,32),(20,-24,32)],0,40000⟩),
  (268,0x1fffffffffff8000000097fffff07ff000000020ffffffffff00001ffff,⟨[(20,-26,32),(20,-24,32),(24,-26,32),(24,-24,32)],0,47708⟩),
  (269,0x1800000000001fffffffffff8000000087fffff03ff000000020ffffffffff00000ffff,⟨[(24,-32,32),(24,-28,32),(28,-32,32),(28,-28,32)],0,53217⟩),
  (270,0x1fffffffffff8000000097fffff01ff000000000ffffffffff00000ffff,⟨[(28,-32,32),(28,-28,32),(32,-32,32),(32,-28,32)],0,55426⟩),
  (271,0x1fffffffffff8000000897fffff03ff000000020ffffffffff00000ffff,⟨[(24,-28,32),(24,-24,32),(32,-28,32),(32,-24,32)],0,53217⟩)]
private def group33 : List Entry := batch33 ++ group34
private theorem cross33 : cross batch33 group33 = true := by decide +kernel
private theorem ok33 : Sound group33 :=
  combine (rows := batch33) (cols := group34) cross33 ok34

private def batch32 : List Entry := [
  (256,0x1ffffffffffffdfffffffffffff01ff0040382ffffffffffff03dffffff,⟨[(6,0,32),(6,8,32),(7,0,32),(7,8,32)],6000,14000⟩),
  (257,0x1ffffffffffffdfffffffffffff01ff0000182ffffffffffff01dffffff,⟨[(7,0,32),(7,8,32),(8,0,32),(8,8,32)],7000,16000⟩),
  (258,0x1ffffffffffffdfffffffffffff03ff0000093ffffffffffff01cffffff,⟨[(8,0,32),(8,8,32),(10,0,32),(10,8,32)],8000,20000⟩),
  (259,0x1ffffffffffff9fffffffffffff03ff0000003efffffffffff01c7fffff,⟨[(10,0,32),(10,8,32),(12,0,32),(12,8,32)],10000,24000⟩),
  (260,0x1fffffffffffc1fffffffffffff07ff0000001e3ffffffffff0003fffff,⟨[(12,0,32),(12,4,32),(16,0,32),(16,4,32)],12000,32000⟩),
  (261,0x1fffffffffffe1fffffffffffff07ff0000003e7ffffffffff0047fffff,⟨[(12,4,32),(12,8,32),(16,4,32),(16,8,32)],18928,32000⟩),
  (262,0x1fffffffffffe1fffffffffffff07ff0000003e7ffffffffff01c7fffff,⟨[(12,8,32),(12,10,32),(16,8,32),(16,10,32)],25856,32000⟩),
  (263,0x100000001fffffffffffe1fffffffffffff03ff0000003e7ffffffffff01cffffff,⟨[(14,10,32),(14,12,32),(16,10,32),(16,12,32)],31320,32000⟩)]
private def group32 : List Entry := batch32 ++ group33
private theorem cross32 : cross batch32 group32 = true := by decide +kernel
private theorem ok32 : Sound group32 :=
  combine (rows := batch32) (cols := group33) cross32 ok33

private def batch31 : List Entry := [
  (248,0x1fffffffffffc0bffffffffffff07ff0000007e3ffffffffff0003fffff,⟨[(8,-16,32),(8,0,32),(12,-16,32),(12,0,32)],0,24000⟩),
  (249,0x1fffffffffff80bffffffffffff07ff0000001e1ffffffffff0001fffff,⟨[(12,-16,32),(12,0,32),(16,-16,32),(16,0,32)],0,32000⟩),
  (250,0x1ffffffffffffffffffffffffff03ff000d18067ffffffffff3ffffffff,⟨[(0,0,32),(0,4,32),(2,0,32),(2,4,32)],0,4000⟩),
  (251,0x1ffffffffffffffffffffffffff01ff000138067ffffffffff0bdffffff,⟨[(2,0,32),(2,4,32),(3,0,32),(3,4,32)],2000,6000⟩),
  (252,0x1fffffffffffc0fffffffffffff01ff00001806fffffffffff01c7fffff,⟨[(3,0,32),(3,2,32),(4,0,32),(4,2,32)],3000,8000⟩),
  (253,0x1fffffffffffe5fffffffffffff01ff00007806fffffffffff01cffffff,⟨[(3,2,32),(3,4,32),(4,2,32),(4,4,32)],6464,8000⟩),
  (254,0x1fffffffffffc5fffffffffffff03ff0040182ffffffffffff01cffffff,⟨[(4,0,32),(4,4,32),(6,0,32),(6,4,32)],4000,12000⟩),
  (255,0x1ffffffffffff1fffffffffffff01ff00401827fffffffffff01cffffff,⟨[(5,4,32),(5,6,32),(6,4,32),(6,6,32)],11928,12000⟩)]
private def group31 : List Entry := batch31 ++ group32
private theorem cross31 : cross batch31 group31 = true := by decide +kernel
private theorem ok31 : Sound group31 :=
  combine (rows := batch31) (cols := group32) cross31 ok32

private def batch30 : List Entry := [
  (240,0x1fffffffffff800780fffffffff07ff0000000e7ffffffffff0001fffff,⟨[(0,-24,32),(0,-16,32),(4,-24,32),(4,-16,32)],0,8000⟩),
  (241,0x1fffffffffff8003807ffffffff07ff0000003f3ffffffffff0000fffff,⟨[(4,-24,32),(4,-16,32),(8,-24,32),(8,-16,32)],0,16000⟩),
  (242,0x1fffffffffff8001807ffffffff07ff0000003e1ffffffffff00007ffff,⟨[(8,-24,32),(8,-16,32),(12,-24,32),(12,-16,32)],0,24000⟩),
  (243,0x1fffffffffff8000007ffffffff1fff0000005e1ffffffffff00005ffff,⟨[(12,-24,32),(12,-16,32),(16,-24,32),(16,-16,32)],0,32000⟩),
  (244,0x1fffffffffffc0fffffffffffff03ff000118027ffffffffff01cffffff,⟨[(0,-16,32),(0,0,32),(2,-16,32),(2,0,32)],0,4000⟩),
  (245,0x1fffffffffffc07ffffffffffff03ff00001806fffffffffff01c3fffff,⟨[(2,-16,32),(2,0,32),(4,-16,32),(4,0,32)],0,8000⟩),
  (246,0x1fffffffffffc07ffffffffffff03ff00000007fffffffffff0143fffff,⟨[(4,-16,32),(4,0,32),(6,-16,32),(6,0,32)],0,12000⟩),
  (247,0x1fffffffffffc03ffffffffffff03ff0000002ffffffffffff0003fffff,⟨[(6,-16,32),(6,0,32),(8,-16,32),(8,0,32)],0,16000⟩)]
private def group30 : List Entry := batch30 ++ group31
private theorem cross30 : cross batch30 group30 = true := by decide +kernel
private theorem ok30 : Sound group30 :=
  combine (rows := batch30) (cols := group31) cross30 ok31

private def batch29 : List Entry := [
  (232,0x1fffffffffffe002c00000007ffffffffffffa0fe00fffffffff9008000000fffffe805,⟨[(24,12,-32),(24,16,-32),(32,12,-32),(32,16,-32)],44784,48000⟩),
  (233,0x1fffffffffff8001000783fffff1fff0000000a7ffffffffff0000fffff,⟨[(0,-32,32),(0,-28,32),(4,-32,32),(4,-28,32)],0,8000⟩),
  (234,0x1fffffffffff80038007cffffff07ff0000000e7ffffffffff0000fffff,⟨[(0,-28,32),(0,-24,32),(4,-28,32),(4,-24,32)],0,8000⟩),
  (235,0x1fffffffffff800100078ffffff07ff000000023ffffffffff00007ffff,⟨[(4,-32,32),(4,-24,32),(6,-32,32),(6,-24,32)],0,12000⟩),
  (236,0x1fffffffffff8000000787fffff07ff0000000e3ffffffffff00007ffff,⟨[(6,-32,32),(6,-24,32),(8,-32,32),(8,-24,32)],0,16000⟩),
  (237,0x200000000001fffffffffff8000000787fffff1fff0000003e3ffffffffff00005ffff,⟨[(8,-32,32),(8,-24,32),(12,-32,32),(12,-24,32)],0,24000⟩),
  (238,0x1fffffffffff8000000387fffff07ff0000003e1ffffffffff00001ffff,⟨[(12,-32,32),(12,-24,32),(14,-32,32),(14,-24,32)],0,28000⟩),
  (239,0x1000000000001fffffffffff8000000387fffff07ff0000001e1ffffffffff00001ffff,⟨[(14,-32,32),(14,-24,32),(16,-32,32),(16,-24,32)],0,32000⟩)]
private def group29 : List Entry := batch29 ++ group30
private theorem cross29 : cross batch29 group29 = true := by decide +kernel
private theorem ok29 : Sound group29 :=
  combine (rows := batch29) (cols := group30) cross29 ok30

private def batch28 : List Entry := [
  (224,0x1fffffffffffe000000000007ffc7fc81000000ff80fffffffff8000000000ffff80000,⟨[(24,-28,-32),(24,-24,-32),(32,-28,-32),(32,-24,-32)],0,53217⟩),
  (225,0x1fffffffffffe000000000007ffffff87600000fff0fffffffffd000000000ffffe0000,⟨[(16,-24,-32),(16,-16,-32),(24,-24,-32),(24,-16,-32)],0,46648⟩),
  (226,0x1fffffffffffe000000000007ffefff876c0000ff80fffffffff0000000000ffffc0000,⟨[(24,-24,-32),(24,-16,-32),(32,-24,-32),(32,-16,-32)],0,51225⟩),
  (227,0x1fffffffffffe000000000007ffffffd7ff4200ffc0fffffffff9000000000fffff0000,⟨[(16,-16,-32),(16,-8,-32),(32,-16,-32),(32,-8,-32)],0,48000⟩),
  (228,0x1fffffffffffe00000000000fffffffffffdfcbff80fffffffff9000000000fffff2000,⟨[(16,-8,-32),(16,0,-32),(32,-8,-32),(32,0,-32)],2136,45957⟩),
  (229,0x1fffffffffffe000000000067ffffffffffffbeff80fffffffffb008000000fffffe004,⟨[(16,0,-32),(16,8,-32),(32,0,-32),(32,8,-32)],16000,45957⟩),
  (230,0x1fffffffffffe000400000187ffffffffffff30ff80ffffffffff00a000000fffffe805,⟨[(16,8,-32),(16,12,-32),(32,8,-32),(32,12,-32)],29856,46819⟩),
  (231,0x1fffffffffffe000c00000007ffffffffffff20ff80ffffffffff00a200000ffffff807,⟨[(16,12,-32),(16,14,-32),(24,12,-32),(24,14,-32)],36784,42380⟩)]
private def group28 : List Entry := batch28 ++ group29
private theorem cross28 : cross batch28 group28 = true := by decide +kernel
private theorem ok28 : Sound group28 :=
  combine (rows := batch28) (cols := group29) cross28 ok29

private def batch27 : List Entry := [
  (216,0x1fffffffffffe000000000007fffffffffff920ffc0ffffffffff08a000000fffffe805,⟨[(12,4,-32),(12,8,-32),(16,4,-32),(16,8,-32)],18928,32000⟩),
  (217,0x1fffffffffffe000400000107fffffffffffd20ffc0ffffffffff48e600400ffffff807,⟨[(12,8,-32),(12,12,-32),(16,8,-32),(16,12,-32)],25856,32000⟩),
  (218,0x1ffffffffffffc00200000007ffc7fc00000000fffeffffffffff800000000ffffc0000,⟨[(16,-32,-32),(16,-30,-32),(32,-32,-32),(32,-30,-32)],0,55426⟩),
  (219,0x1ffffffffffff800000000007ffc7fc00000000fffafffffffffd800000000ffffc0000,⟨[(16,-30,-32),(16,-28,-32),(24,-30,-32),(24,-28,-32)],0,48000⟩),
  (220,0x1fffffffffffe000000000007ffc7fc80000000ff80fffffffff8000000000ffff80000,⟨[(24,-30,-32),(24,-28,-32),(32,-30,-32),(32,-28,-32)],0,54296⟩),
  (221,0x1ffffffffffff000000000007ffc7fc00000000fff2fffffffffd000000000ffffe0000,⟨[(16,-28,-32),(16,-26,-32),(24,-28,-32),(24,-26,-32)],0,48000⟩),
  (222,0x1fffffffffffe000000000007ffcffc80000000fff0fffffffffd000000000ffffe0000,⟨[(16,-26,-32),(16,-24,-32),(20,-26,-32),(20,-24,-32)],0,40000⟩),
  (223,0x1fffffffffffe000000000007ffc7fc80000000ffc0fffffffff8000000000ffffc0000,⟨[(20,-26,-32),(20,-24,-32),(24,-26,-32),(24,-24,-32)],0,47708⟩)]
private def group27 : List Entry := batch27 ++ group28
private theorem cross27 : cross batch27 group27 = true := by decide +kernel
private theorem ok27 : Sound group27 :=
  combine (rows := batch27) (cols := group28) cross27 ok28

private def batch26 : List Entry := [
  (208,0x1fffffffffffe000000000007fffffffffffd82ff80fffffffffb08ee00400ffffff805,⟨[(6,0,-32),(6,4,-32),(7,0,-32),(7,4,-32)],6000,14000⟩),
  (209,0x1fffffffffffe000000000007fffffffffffd30ff80fffffffffb08fe04400ffffff807,⟨[(6,4,-32),(6,6,-32),(7,4,-32),(7,6,-32)],12928,14000⟩),
  (210,0x1fffffffffffe000000000007fffffffffffd80ff80ffffffffff08e600000ffffff804,⟨[(7,0,-32),(7,4,-32),(8,0,-32),(8,4,-32)],7000,16000⟩),
  (211,0x1fffffffffffe000000000007fffffffffffd30ff80ffffffffff08fe04400ffffff807,⟨[(7,4,-32),(7,8,-32),(8,4,-32),(8,8,-32)],13928,16000⟩),
  (212,0x1fffffffffffe000000000007fffffffffffd88ffc0ffffffffff48e000000fffffe804,⟨[(8,0,-32),(8,4,-32),(12,0,-32),(12,4,-32)],8000,24000⟩),
  (213,0x1fffffffffffe000000000007fffffffffffd30ff80ffffffffff09ee00400ffffff807,⟨[(8,4,-32),(8,8,-32),(10,4,-32),(10,8,-32)],14928,20000⟩),
  (214,0x1fffffffffffe000000000007fffffffffffd20ff80ffffffffff08e200000ffffff805,⟨[(10,4,-32),(10,8,-32),(12,4,-32),(12,8,-32)],16928,24000⟩),
  (215,0x1fffffffffffe000000000007fffffffffffd00ffc0ffffffffff008000000fffffe004,⟨[(12,0,-32),(12,4,-32),(16,0,-32),(16,4,-32)],12000,32000⟩)]
private def group26 : List Entry := batch26 ++ group27
private theorem cross26 : cross batch26 group26 = true := by decide +kernel
private theorem ok26 : Sound group26 :=
  combine (rows := batch26) (cols := group27) cross26 ok27

private def batch25 : List Entry := [
  (200,0x1fffffffffffe000000000007fffffffffffe00ffc0ffffffffff09fe00000ffffff804,⟨[(4,-16,-32),(4,0,-32),(8,-16,-32),(8,0,-32)],0,16000⟩),
  (201,0x1fffffffffffe000000000007fffffffffffe40ffc0ffffffffff488000000fffffe004,⟨[(8,-16,-32),(8,0,-32),(12,-16,-32),(12,0,-32)],0,24000⟩),
  (202,0x1fffffffffffe000000000007ffffffffffdec0ffc0ffffffffff000000000fffffa000,⟨[(12,-16,-32),(12,0,-32),(16,-16,-32),(16,0,-32)],0,32000⟩),
  (203,0x1fffffffffffe000000000007fffffffffffffaff80fffffffffb00a200524ffffffcb7,⟨[(0,0,-32),(0,4,-32),(2,0,-32),(2,4,-32)],0,4000⟩),
  (204,0x1fffffffffffe000000000007fffffffffffffaff80fffffffffb00a606d00ffffff837,⟨[(2,0,-32),(2,4,-32),(3,0,-32),(3,4,-32)],2000,6000⟩),
  (205,0x1fffffffffffe000000000007ffffffffffffe2ff80fffffffffb00e607c00ffffff807,⟨[(3,0,-32),(3,4,-32),(4,0,-32),(4,4,-32)],3000,8000⟩),
  (206,0x1fffffffffffe000000000007ffffffffffffc2ff80ffffffffff08fe46400ffffff807,⟨[(4,0,-32),(4,4,-32),(6,0,-32),(6,4,-32)],4000,12000⟩),
  (207,0x1fffffffffffe000000000007fffffffffffd30ff80fffffffffb08ee46400ffffff807,⟨[(5,4,-32),(5,6,-32),(6,4,-32),(6,6,-32)],11928,12000⟩)]
private def group25 : List Entry := batch25 ++ group26
private theorem cross25 : cross batch25 group25 = true := by decide +kernel
private theorem ok25 : Sound group25 :=
  combine (rows := batch25) (cols := group26) cross25 ok26

private def batch24 : List Entry := [
  (192,0x1fffffffffffe400200000007ffeffc00000000ffc0ffffffffff000000000ffffe0000,⟨[(14,-32,-32),(14,-24,-32),(16,-32,-32),(16,-24,-32)],0,32000⟩),
  (193,0x1fffffffffffe000000000007ffffffffe00000ffc0ffffffffff00a600000fffffe000,⟨[(0,-24,-32),(0,-16,-32),(4,-24,-32),(4,-16,-32)],0,8000⟩),
  (194,0x1fffffffffffe000000000007fffffff7c00000ffc0ffffffffff08c000000fffff8000,⟨[(4,-24,-32),(4,-16,-32),(8,-24,-32),(8,-16,-32)],0,16000⟩),
  (195,0x1fffffffffffe000000000007fffffd80000000ffc0ffffffffff080000000fffff0000,⟨[(8,-24,-32),(8,-20,-32),(12,-24,-32),(12,-20,-32)],0,24000⟩),
  (196,0x1fffffffffffe000000000007fffffd81000000fff0ffffffffff400000000fffff0000,⟨[(12,-24,-32),(12,-20,-32),(16,-24,-32),(16,-20,-32)],0,32000⟩),
  (197,0x1fffffffffffe000000000007ffffffd7400000fff8fffffffffffc0000000fffff0000,⟨[(8,-20,-32),(8,-16,-32),(16,-20,-32),(16,-16,-32)],0,32000⟩),
  (198,0x1fffffffffffe000000000007fffffffffffe00ff80fffffffff900a200500ffffff807,⟨[(0,-16,-32),(0,0,-32),(2,-16,-32),(2,0,-32)],0,4000⟩),
  (199,0x1fffffffffffe000000000007fffffffffffe00ff80fffffffffb00e606400ffffff804,⟨[(2,-16,-32),(2,0,-32),(4,-16,-32),(4,0,-32)],0,8000⟩)]
private def group24 : List Entry := batch24 ++ group25
private theorem cross24 : cross batch24 group24 = true := by decide +kernel
private theorem ok24 : Sound group24 :=
  combine (rows := batch24) (cols := group25) cross24 ok25

private def batch23 : List Entry := [
  (184,0x130000f8c0001fffffffffff80000003807ffff57ff0000001e3ffffffffff00005ffff,⟨[(6,-32,24),(6,-32,32),(8,-32,24),(8,-32,32)],0,16000⟩),
  (185,0x1f000efac0001fffffffffff8000000280fffffffff400006fe3ffffffffff00005ffff,⟨[(8,-32,24),(8,-32,32),(16,-32,24),(16,-32,32)],0,32000⟩),
  (186,0x1f000fffdf001fffffffffff8000000082fffffffff0000009e1ffffffffff00001ffff,⟨[(16,-32,16),(16,-32,32),(32,-32,16),(32,-32,32)],0,55426⟩),
  (187,0x1fffffffffffe100000000007fffff840000000fff0fffffffffd00a000000fffff8000,⟨[(0,-32,-32),(0,-28,-32),(4,-32,-32),(4,-28,-32)],0,8000⟩),
  (188,0x1fffffffffffe000000000007fffffe70000000ffc0ffffffffff00a000000fffff8000,⟨[(0,-28,-32),(0,-24,-32),(4,-28,-32),(4,-24,-32)],0,8000⟩),
  (189,0x1fffffffffffe200000000007fffffc40000000fff0ffffffffff08c000000fffff0000,⟨[(4,-32,-32),(4,-24,-32),(8,-32,-32),(8,-24,-32)],0,16000⟩),
  (190,0x1fffffffffffe200000000007fffffc00000000fff0ffffffffff088000000fffff0000,⟨[(8,-32,-32),(8,-24,-32),(12,-32,-32),(12,-24,-32)],0,24000⟩),
  (191,0x1fffffffffffe400000000007ffeffc00000000ffc0ffffffffff080000000ffffe0000,⟨[(12,-32,-32),(12,-24,-32),(14,-32,-32),(14,-24,-32)],0,28000⟩)]
private def group23 : List Entry := batch23 ++ group24
private theorem cross23 : cross batch23 group23 = true := by decide +kernel
private theorem ok23 : Sound group23 :=
  combine (rows := batch23) (cols := group24) cross23 ok24

private def batch22 : List Entry := [
  (176,0x1f800fffff001fffffffffff800000000003fffffffe00006fe1ffffffffff00001ffff,⟨[(8,-32,16),(8,-32,18),(16,-32,16),(16,-32,18)],0,32000⟩),
  (177,0x1fe00fffff001fffffffffff80000002800bfffffffffc04ffffffffffffff0000dffff,⟨[(0,-32,18),(0,-32,20),(8,-32,18),(8,-32,20)],0,16000⟩),
  (178,0x1f800fffc7001fffffffffff800000000007fffffffe00006fe1ffffffffff00001ffff,⟨[(8,-32,18),(8,-32,20),(16,-32,18),(16,-32,20)],0,32000⟩),
  (179,0x1fc00ffff1001fffffffffff80000002801ffffffffffc00ffffffffffffff0000fffff,⟨[(0,-32,20),(0,-32,22),(16,-32,20),(16,-32,22)],0,32000⟩),
  (180,0x1fc00ffec0001fffffffffff80000002803ffffffffefc007fffffffffffff0000fffff,⟨[(0,-32,22),(0,-32,24),(16,-32,22),(16,-32,24)],0,32000⟩),
  (181,0x400000c0001fffffffffff8001000781fffff17ff000000023ffffffffff0000fffff,⟨[(0,-32,24),(0,-32,32),(2,-32,24),(2,-32,32)],0,4000⟩),
  (182,0x800076c0001fffffffffff80000007817ffff17ff0000000a3ffffffffff00007ffff,⟨[(2,-32,24),(2,-32,32),(4,-32,24),(4,-32,32)],0,8000⟩),
  (183,0x18000f0c0001fffffffffff80000007817ffff17ff0000000a3ffffffffff00007ffff,⟨[(4,-32,24),(4,-32,32),(6,-32,24),(6,-32,32)],0,12000⟩)]
private def group22 : List Entry := batch22 ++ group23
private theorem cross22 : cross batch22 group22 = true := by decide +kernel
private theorem ok22 : Sound group22 :=
  combine (rows := batch22) (cols := group23) cross22 ok23

private def batch21 : List Entry := [
  (168,0x1fc00fffff001fffffffffff80000000000207fffffe00007fe1ffffffffff00000dfff,⟨[(8,-32,10),(8,-32,12),(16,-32,10),(16,-32,12)],0,32000⟩),
  (169,0x1fe00fffff001fffffffffff8000000080031ffffffffe6fffffffffffffff0000dffff,⟨[(0,-32,12),(0,-32,16),(8,-32,12),(8,-32,16)],0,16000⟩),
  (170,0x1fc00fffff001fffffffffff8000000000037ffffffe00007fe1ffffffffff00001ffff,⟨[(8,-32,12),(8,-32,16),(16,-32,12),(16,-32,16)],0,32000⟩),
  (171,0x1fe00fffff705fe43fffffff800000000000007fffff80006da0eff51f829b000000340,⟨[(16,-32,0),(16,-32,8),(24,-32,0),(24,-32,8)],0,40793⟩),
  (172,0x1fe00fffff70ffa03fffffe7820000000000007f01fc000000000040188000000000000,⟨[(24,-32,0),(24,-32,4),(32,-32,0),(32,-32,4)],0,45432⟩),
  (173,0x1fc00fffff305fe03fffffff8000000000002eff07f8000000000840198001000000000,⟨[(24,-32,4),(24,-32,8),(32,-32,4),(32,-32,8)],0,45957⟩),
  (174,0x1fc00fffff101fffffffffff800000000017fffffffc000049a0ffffffffff000005fff,⟨[(16,-32,8),(16,-32,16),(32,-32,8),(32,-32,16)],0,48000⟩),
  (175,0x1fe00fffff001fffffffffff800000008003fffffffffc2cffffffffffffff0000dffff,⟨[(0,-32,16),(0,-32,18),(8,-32,16),(8,-32,18)],0,16000⟩)]
private def group21 : List Entry := batch21 ++ group22
private theorem cross21 : cross batch21 group21 = true := by decide +kernel
private theorem ok21 : Sound group21 :=
  combine (rows := batch21) (cols := group22) cross21 ok22

private def batch20 : List Entry := [
  (160,0x1ff00ffffff01fe03fffffe0000000000000000fffffffffffffffffffffffe10005fc8,⟨[(4,-32,0),(4,-32,2),(8,-32,0),(8,-32,2)],0,16000⟩),
  (161,0x1ff00ffffff01fe03ffffe61000000000000000ffffffe6c7ffbfffddfffdf800000700,⟨[(8,-32,0),(8,-32,2),(16,-32,0),(16,-32,2)],0,32000⟩),
  (162,0x1ff00ffffff01fffffffffff000000000000000ffffffffffffffffffffffff9c1ddfff,⟨[(0,-32,2),(0,-32,4),(16,-32,2),(16,-32,4)],0,32000⟩),
  (163,0x1ff00fffff101fffffffffff800000000002000ffffffffffffffffffffffff101dffff,⟨[(0,-32,4),(0,-32,6),(16,-32,4),(16,-32,6)],0,32000⟩),
  (164,0x1ff00fffff001fffffffffff800000000002025fffffffffffffffffffffffe101dffff,⟨[(0,-32,6),(0,-32,8),(16,-32,6),(16,-32,8)],0,32000⟩),
  (165,0x1ff00fffff001fffffffffff800000000002025fffffffffffffffffffffffe101dffff,⟨[(0,-32,8),(0,-32,10),(8,-32,8),(8,-32,10)],0,16000⟩),
  (166,0x1fe00fffff001fffffffffff800000000000027fffff00007fe3ffffffffff00000dfff,⟨[(8,-32,8),(8,-32,10),(16,-32,8),(16,-32,10)],0,32000⟩),
  (167,0x1fe00fffff001fffffffffff80000000000303ffffffff7fffffffffffffff0001dffff,⟨[(0,-32,10),(0,-32,12),(8,-32,10),(8,-32,12)],0,16000⟩)]
private def group20 : List Entry := batch20 ++ group21
private theorem cross20 : cross batch20 group20 = true := by decide +kernel
private theorem ok20 : Sound group20 :=
  combine (rows := batch20) (cols := group21) cross20 ok21

private def batch19 : List Entry := [
  (152,0x1ffd8ffffff01ff03fffff60000000000000000fffffffffffffffffffffffffffddffa,⟨[(0,-32,-2),(0,-32,0),(4,-32,-2),(4,-32,0)],0,8000⟩),
  (153,0x1ff00ffffff01fe03ffffe60000000000000000ffffffffffffffffffffffff18101740,⟨[(4,-32,-2),(4,-32,0),(8,-32,-2),(8,-32,0)],0,16000⟩),
  (154,0x1ff00ffffff05fe03ffffe60000000000000000ffffffffffffffffd9f9293e00000100,⟨[(8,-32,-2),(8,-32,0),(16,-32,-2),(16,-32,0)],0,32000⟩),
  (155,0x1fffffffffffff003ffffc207fa820000000000fffffffffffffc840100000ffff00000,⟨[(16,-32,-16),(16,-32,-8),(32,-32,-16),(32,-32,-8)],0,48000⟩),
  (156,0x1ff08fffffffff803ffffe611e0000000000000ffffffb607ff0cf60188000c00000000,⟨[(16,-32,-8),(16,-32,0),(24,-32,-8),(24,-32,0)],0,40793⟩),
  (157,0x1ff00fffffffff003ffffc613fa000000000000fc1ffc00048000000100000000000000,⟨[(24,-32,-8),(24,-32,-4),(32,-32,-8),(32,-32,-4)],0,45957⟩),
  (158,0x1ff00ffffff3ff803ffffe638e0000000000001f01ff000040000000180000000000000,⟨[(24,-32,-4),(24,-32,0),(32,-32,-4),(32,-32,0)],0,45432⟩),
  (159,0x1ff80ffffff01ffd3fffffe0000000000000000ffffffffffffffffffffffffff1ddfff,⟨[(0,-32,0),(0,-32,2),(4,-32,0),(4,-32,2)],0,8000⟩)]
private def group19 : List Entry := batch19 ++ group20
private theorem cross19 : cross batch19 group19 = true := by decide +kernel
private theorem ok19 : Sound group19 :=
  combine (rows := batch19) (cols := group20) cross19 ok20

private def batch18 : List Entry := [
  (144,0x1fffffffffffff803ffffc007f8400000000000ffffffffffffffffffffe93fffff8000,⟨[(0,-32,-14),(0,-32,-12),(16,-32,-14),(16,-32,-12)],0,32000⟩),
  (145,0x1fffffffffffff803ffffc007f0000000000000fffffffffffffffffffffdbfffffc000,⟨[(0,-32,-12),(0,-32,-10),(16,-32,-12),(16,-32,-10)],0,32000⟩),
  (146,0x1fffffffffffffc03ffffc007e0000000000000fffffffffffffffffffffffffffdd700,⟨[(0,-32,-10),(0,-32,-8),(16,-32,-10),(16,-32,-8)],0,32000⟩),
  (147,0x1fffffffffffffc03ffffc00620000000000000fffffffffffffffffffffffffffdd700,⟨[(0,-32,-8),(0,-32,-6),(8,-32,-8),(8,-32,-6)],0,16000⟩),
  (148,0x1fffefffffffff803ffffc000e0000000000000ffffffffffffffffd1f8000ffb500000,⟨[(8,-32,-8),(8,-32,-6),(16,-32,-8),(16,-32,-6)],0,32000⟩),
  (149,0x1fffffffffffffe03ffffc20400000000000000fffffffffffffffffffffffffffdd7c0,⟨[(0,-32,-6),(0,-32,-4),(16,-32,-6),(16,-32,-4)],0,32000⟩),
  (150,0x1fffefffffffdfe03ffffe60000000000000000fffffffffffffffffffffffffffddfe8,⟨[(0,-32,-4),(0,-32,-2),(8,-32,-4),(8,-32,-2)],0,16000⟩),
  (151,0x1ff00ffffff0df803ffffc60000000000000000ffffffffffffffffd9f8013e10000000,⟨[(8,-32,-4),(8,-32,-2),(16,-32,-4),(16,-32,-2)],0,32000⟩)]
private def group18 : List Entry := batch18 ++ group19
private theorem cross18 : cross batch18 group18 = true := by decide +kernel
private theorem ok18 : Sound group18 :=
  combine (rows := batch18) (cols := group19) cross18 ok19

private def batch17 : List Entry := [
  (136,0x1fffffffffffff003fff80007ffc60000000000ffffffffffffff8cd080000fffff0000,⟨[(4,-32,-24),(4,-32,-20),(8,-32,-24),(8,-32,-20)],0,16000⟩),
  (137,0x1fffffffffffff800007fc007ffe40000000000fffefffffffffd00a000000fffff8000,⟨[(0,-32,-20),(0,-32,-16),(2,-32,-20),(2,-32,-16)],0,4000⟩),
  (138,0x1fffffffffffff002ffffc007ffc40000000000fffefffffffffd00a000000fffff0000,⟨[(2,-32,-20),(2,-32,-16),(4,-32,-20),(4,-32,-16)],0,8000⟩),
  (139,0x1fffffffffffff003ffffc007ffc00000000000ffffffffffffffedd1e0000fffff0000,⟨[(4,-32,-20),(4,-32,-16),(8,-32,-20),(8,-32,-16)],0,16000⟩),
  (140,0x1fffffffffffff003ffffc007ffc68000000000fffffffffffffffe0180000ffffe0000,⟨[(8,-32,-24),(8,-32,-16),(16,-32,-24),(16,-32,-16)],0,32000⟩),
  (141,0x1ffffffffffffe003fffbc007ffc7b800000000ffffffffffffff800000000ffffc0000,⟨[(16,-32,-32),(16,-32,-16),(32,-32,-32),(32,-32,-16)],0,55426⟩),
  (142,0x1fffffffffffff803ffffc007fc400000000000ffffffffffffffffffffa92fffff8000,⟨[(0,-32,-16),(0,-32,-14),(8,-32,-16),(8,-32,-14)],0,16000⟩),
  (143,0x1fffffffffffff003ffffc007fa000000000000ffffffffffffffff0180000ffffc0000,⟨[(8,-32,-16),(8,-32,-14),(16,-32,-16),(16,-32,-14)],0,32000⟩)]
private def group17 : List Entry := batch17 ++ group18
private theorem cross17 : cross batch17 group17 = true := by decide +kernel
private theorem ok17 : Sound group17 :=
  combine (rows := batch17) (cols := group18) cross17 ok18

private def batch16 : List Entry := [
  (128,0x1fffffffffffe100000000007fffff040000000fff0fffffffffd00a000000fffff8000,⟨[(0,-32,-32),(0,-32,-28),(4,-32,-32),(4,-32,-28)],0,8000⟩),
  (129,0x1fffffffffffe300001780007ffffc000000000fff2ffffffffff00a000000fffff8000,⟨[(0,-32,-28),(0,-32,-24),(4,-32,-28),(4,-32,-24)],0,8000⟩),
  (130,0x1fffffffffffe200000000007fffff000000000fff0ffffffffff08c000000fffff0000,⟨[(4,-32,-32),(4,-32,-28),(8,-32,-32),(8,-32,-28)],0,16000⟩),
  (131,0x1fffffffffffe300010180007ffe78000000000ffd0fffffffffd008000000fffff0000,⟨[(4,-32,-28),(4,-32,-24),(6,-32,-28),(6,-32,-24)],0,12000⟩),
  (132,0x1fffffffffffe60002a980007ffc78000000000ffd0ffffffffff008000000fffff0000,⟨[(6,-32,-28),(6,-32,-24),(8,-32,-28),(8,-32,-24)],0,16000⟩),
  (133,0x1ffffffffffffe0036ab80007ffe7f000000000fffffffffffffffe8100000fffff0000,⟨[(8,-32,-32),(8,-32,-24),(16,-32,-32),(16,-32,-24)],0,32000⟩),
  (134,0x1fffffffffffe1000007e0007ffe70000000000fff2fffffffffd008000000fffff8000,⟨[(0,-32,-24),(0,-32,-20),(2,-32,-24),(2,-32,-20)],0,4000⟩),
  (135,0x1ffffffffffff3000157c0007ffe60000000000fff2fffffffffd008000000fffff0000,⟨[(2,-32,-24),(2,-32,-20),(4,-32,-24),(4,-32,-20)],0,8000⟩)]
private def group16 : List Entry := batch16 ++ group17
private theorem cross16 : cross batch16 group16 = true := by decide +kernel
private theorem ok16 : Sound group16 :=
  combine (rows := batch16) (cols := group17) cross16 ok17

private def batch15 : List Entry := [
  (120,0xdffffffffffeffffffffffffffcfff9fffffff00000000000000000000000000000000,⟨[(32,0,0),(32,0,2),(32,2,0),(32,2,2)],32000,32125⟩),
  (121,0xdfbffc47ffffffffffffffffffcfff9fffffff00000000000000000000000000000003,⟨[(32,0,2),(32,0,4),(32,2,2),(32,2,4)],32000,32311⟩),
  (122,0x31f70030fffffffffffffffffcfffbfffffff0000000000000000000000000000014f,⟨[(32,0,4),(32,0,6),(32,2,4),(32,2,6)],32000,32620⟩),
  (123,0x10f00000823fffffffffffe1fcfffbfffffff000400000000000000880010000003ff,⟨[(32,0,6),(32,0,8),(32,2,6),(32,2,8)],32000,33046⟩),
  (124,0x10f00000823ffffffffffffffffffffffffff000700000000000001981ff000007fff,⟨[(32,0,8),(32,0,12),(32,4,8),(32,4,12)],32000,34410⟩),
  (125,0x300000001fffffffffffe1fffffffffffff000700000000000003fffff00001ffff,⟨[(32,0,12),(32,0,16),(32,4,12),(32,4,16)],32000,36000⟩),
  (126,0x700000001ffffffffffff1fffffffffffff001f0000000007fffffffff0000fffff,⟨[(32,0,16),(32,0,32),(32,8,16),(32,8,32)],32000,45957⟩),
  (127,0x100000001fffffffffffe1fffffffffffff003f0000000017fffffffff0001fffff,⟨[(32,8,24),(32,8,32),(32,12,24),(32,12,32)],45856,46819⟩)]
private def group15 : List Entry := batch15 ++ group16
private theorem cross15 : cross batch15 group15 = true := by decide +kernel
private theorem ok15 : Sound group15 :=
  combine (rows := batch15) (cols := group16) cross15 ok16

private def batch14 : List Entry := [
  (112,0x1fffffffffffe000000000007fffffffffff920f000fffffff5f0000000000fffff0000,⟨[(32,0,-32),(32,0,-16),(32,4,-32),(32,4,-16)],32000,45432⟩),
  (113,0x1fffffffffffe002c00000007ffffffffffffe2f000fffffff5f0000000000fffff2000,⟨[(32,4,-32),(32,4,-16),(32,8,-32),(32,8,-16)],38928,45957⟩),
  (114,0x1fffffffffffe000400000007ffffffffffff20f800fffffff5f1000000000fffff2000,⟨[(32,8,-32),(32,8,-24),(32,12,-32),(32,12,-24)],45856,46819⟩),
  (115,0x1fffffffffffe000c00002007ffffffffffff20c000febff80040000000000ffffa0000,⟨[(32,0,-16),(32,0,-12),(32,4,-16),(32,4,-12)],32000,36000⟩),
  (116,0x1fffffffffffe026c0000306fffffffffffffffc0009c3d000000000000000ffff80000,⟨[(32,0,-12),(32,0,-8),(32,4,-12),(32,4,-8)],32000,34410⟩),
  (117,0x1fffffffffffe026c0000306fffefff9fffffe780009000000000000000000de3e00000,⟨[(32,0,-8),(32,0,-6),(32,2,-8),(32,2,-6)],32000,33046⟩),
  (118,0x1fffffffffffe0aef90073fffffefff9fffffff00000000000000000000000803e00000,⟨[(32,0,-6),(32,0,-4),(32,2,-6),(32,2,-4)],32000,32620⟩),
  (119,0x1fffffffffffeffffffffffffffcfff9fffffff00000000000000000000000000400000,⟨[(32,0,-4),(32,0,0),(32,1,-4),(32,1,0)],32000,32265⟩)]
private def group14 : List Entry := batch14 ++ group15
private theorem cross14 : cross batch14 group14 = true := by decide +kernel
private theorem ok14 : Sound group14 :=
  combine (rows := batch14) (cols := group15) cross14 ok15

private def batch13 : List Entry := [
  (104,0x1fffffffffff81a82bf9fffffff000700000000000001983ff000001fff,⟨[(32,-10,16),(32,-10,18),(32,-8,16),(32,-8,18)],14670,38053⟩),
  (105,0x1fffffffffff81a82bf9fffffff000f00000000000401b9fff000001fff,⟨[(32,-12,18),(32,-12,20),(32,-8,18),(32,-8,20)],11204,39598⟩),
  (106,0x1fffffffffff81a82bfbfffffff001f0000000000071ffffff000007fff,⟨[(32,-12,20),(32,-12,24),(32,-8,20),(32,-8,24)],11204,41762⟩),
  (107,0x1fffffffffff81a8abfbfffffff001f0000000000bffffffff00000ffff,⟨[(32,-16,24),(32,-16,28),(32,-8,24),(32,-8,28)],4272,45432⟩),
  (108,0x1fffffffffff80a8affffffffff003f0000000004fffffffff00001ffff,⟨[(32,-16,28),(32,-16,32),(32,-8,28),(32,-8,32)],4272,48000⟩),
  (109,0x1fffffffffff81f8fffffffffff000f0000000000077ffffff00000ffff,⟨[(32,-8,16),(32,-8,24),(32,-4,16),(32,-4,24)],18136,40793⟩),
  (110,0x1fffffffffffa1fdfffffffffff000f000000000007fffffff00001ffff,⟨[(32,-4,16),(32,-4,24),(32,0,16),(32,0,24)],25068,40200⟩),
  (111,0x1fffffffffff81fffffffffffff003f0000000003fffffffff00003ffff,⟨[(32,-8,24),(32,-8,32),(32,0,24),(32,0,32)],18136,45957⟩)]
private def group13 : List Entry := batch13 ++ group14
private theorem cross13 : cross batch13 group13 = true := by decide +kernel
private theorem ok13 : Sound group13 :=
  combine (rows := batch13) (cols := group14) cross13 ok14

private def batch12 : List Entry := [
  (96,0xc1001fffffffffff80000bd8fffffff001f00000000000401f9fff000001fff,⟨[(32,-16,20),(32,-16,21),(32,-14,20),(32,-14,21)],4272,41485⟩),
  (97,0x1fffffffffff80082bf9fffffff000f00000000000401f9fff000001fff,⟨[(32,-14,20),(32,-14,21),(32,-12,20),(32,-12,21)],7738,40756⟩),
  (98,0x40001fffffffffff80002bf9fffffff001f00000000000601fbfff000001fff,⟨[(32,-16,21),(32,-16,22),(32,-12,21),(32,-12,22)],4272,42000⟩),
  (99,0x40001fffffffffff800003d8fffffff001f00000000008719fffff000001fff,⟨[(32,-16,22),(32,-16,24),(32,-15,22),(32,-15,24)],4272,43082⟩),
  (100,0x1fffffffffff80000bd9fffffff001f00000000000719fffff000001fff,⟨[(32,-15,22),(32,-15,24),(32,-14,22),(32,-14,24)],6005,42721⟩),
  (101,0x1fffffffffff80002bf9fffffff001f0000000000071dfffff000001fff,⟨[(32,-14,22),(32,-14,24),(32,-12,22),(32,-12,24)],7738,42380⟩),
  (102,0x1c00001fffffffffff81a82bf8fffffff0007000000000000019801f000001fff,⟨[(32,-12,16),(32,-12,17),(32,-10,16),(32,-10,17)],11204,38171⟩),
  (103,0x1fffffffffff81a82bf9fffffff000f00000000000001980ff000001fff,⟨[(32,-12,17),(32,-12,18),(32,-10,17),(32,-10,18)],11204,38627⟩)]
private def group12 : List Entry := batch12 ++ group13
private theorem cross12 : cross batch12 group12 = true := by decide +kernel
private theorem ok12 : Sound group12 :=
  combine (rows := batch12) (cols := group13) cross12 ok13

private def batch11 : List Entry := [
  (88,0x4000001fffffffffff81a87ff9fffffff0007000000000000019801f000001fff,⟨[(32,-8,12),(32,-8,16),(32,-6,12),(32,-6,16)],18136,36661⟩),
  (89,0x1fffffffffffa1f8fff9fffffff000700000000000001980ff000001fff,⟨[(32,-6,12),(32,-6,16),(32,-4,12),(32,-4,16)],21602,36277⟩),
  (90,0x1fffffffffffa1fcfffffffffff000700000000000001b9fff000007fff,⟨[(32,-4,12),(32,-4,16),(32,0,12),(32,0,16)],25068,36000⟩),
  (91,0x7fc3001fffffffffff80a82bd8fffffff000f00000000000001980df000001fff,⟨[(32,-16,16),(32,-16,18),(32,-12,16),(32,-12,18)],4272,40050⟩),
  (92,0x3fc3001fffffffffff80002bd8fffffff000f00000000000401b93ff000001fff,⟨[(32,-16,18),(32,-16,20),(32,-14,18),(32,-14,20)],4272,40988⟩),
  (93,0x1280001fffffffffff80002bd8fffffff000f00000000000401b9bff000001fff,⟨[(32,-14,18),(32,-14,20),(32,-13,18),(32,-13,20)],7738,40250⟩),
  (94,0x200001fffffffffff80282bf8fffffff000f00000000000001b83ff000001fff,⟨[(32,-13,18),(32,-13,19),(32,-12,18),(32,-12,19)],9471,39421⟩),
  (95,0x1fffffffffff80082bf8fffffff000f00000000000401b9fff000001fff,⟨[(32,-13,19),(32,-13,20),(32,-12,19),(32,-12,20)],9471,39913⟩)]
private def group11 : List Entry := batch11 ++ group12
private theorem cross11 : cross batch11 group11 = true := by decide +kernel
private theorem ok11 : Sound group11 :=
  combine (rows := batch11) (cols := group12) cross11 ok12

private def batch10 : List Entry := [
  (80,0x7c0c201fffffffffff81a82bf9fffffff0007000000000000019801f000001fff,⟨[(32,-10,12),(32,-10,16),(32,-8,12),(32,-8,16)],14670,37149⟩),
  (81,0x1dfbfffffffffffffffffffffffcfff9fffffff00000000000000000000000000000000,⟨[(32,-8,0),(32,-8,4),(32,0,0),(32,0,4)],18136,33227⟩),
  (82,0xd001ffffeff5ffffffffffff1f87ff9fffffff00070000000000000100000000000003,⟨[(32,-8,4),(32,-8,8),(32,-4,4),(32,-4,8)],18136,33942⟩),
  (83,0xc10fff438ff7ffffffffffffdfcfff9fffffff0000000000000000000000000000000b,⟨[(32,-4,4),(32,-4,6),(32,0,4),(32,0,6)],25068,32803⟩),
  (84,0xffc030ee1ffffffffffff1fcfff9fffffff0007000000000000000800100000015f,⟨[(32,-4,6),(32,-4,8),(32,0,6),(32,0,8)],25068,33227⟩),
  (85,0xefc18661fffffffffffa1f87ff9fffffff000700000000000001880030000003ff,⟨[(32,-8,8),(32,-8,12),(32,-4,8),(32,-4,12)],18136,35100⟩),
  (86,0x10801fffffffffffa1f8fff9fffffff00070000000000000188003000000fff,⟨[(32,-4,8),(32,-4,12),(32,-2,8),(32,-2,12)],25068,34410⟩),
  (87,0x300000001fffffffffffe1fcfffbfffffff00070000000000000188007000001fff,⟨[(32,-2,8),(32,-2,12),(32,0,8),(32,0,12)],28534,34235⟩)]
private def group10 : List Entry := batch10 ++ group11
private theorem cross10 : cross batch10 group10 = true := by decide +kernel
private theorem ok10 : Sound group10 :=
  combine (rows := batch10) (cols := group11) cross10 ok11

private def batch9 : List Entry := [
  (72,0x1fffffffffffffa6fffffffffffc7ff87ffffffc0048000000000000000000000000000,⟨[(32,-16,-8),(32,-16,0),(32,-8,-8),(32,-8,0)],4272,36661⟩),
  (73,0x1fffffffffffee007ffffbff7ffcfff87fff936c0008000000000000000000002400000,⟨[(32,-8,-8),(32,-8,-4),(32,-4,-8),(32,-4,-4)],18136,33942⟩),
  (74,0x1fffffffffffec26ffc473fffffcfff9fffffffc0001000000000000000000843e00000,⟨[(32,-4,-8),(32,-4,-4),(32,0,-8),(32,0,-4)],25068,33227⟩),
  (75,0x1fffffffffffffbffffffffffffcfff9fffffff00000000000000000000000000000000,⟨[(32,-8,-4),(32,-8,0),(32,0,-4),(32,0,0)],18136,33227⟩),
  (76,0x1ff0fffffffffffffffffffffff87ff8fffffff80070000000000000180000000000000,⟨[(32,-16,0),(32,-16,8),(32,-8,0),(32,-8,8)],4272,36661⟩),
  (77,0x1d000fffdf33ffffffffffffbfa82ff8fffffff0007000000000000018800100000014b,⟨[(32,-16,8),(32,-16,12),(32,-8,8),(32,-8,12)],4272,37736⟩),
  (78,0xc000effcf107fffffffffff81a82bd8fffffff000f00000000000001980130000007fb,⟨[(32,-16,12),(32,-16,16),(32,-12,12),(32,-12,16)],4272,39192⟩),
  (79,0xff0e001fffffffffff81a82bf8fffffff0007000000000000019801f0000017fb,⟨[(32,-12,12),(32,-12,16),(32,-10,12),(32,-10,16)],11204,37736⟩)]
private def group9 : List Entry := batch9 ++ group10
private theorem cross9 : cross batch9 group9 = true := by decide +kernel
private theorem ok9 : Sound group9 :=
  combine (rows := batch9) (cols := group10) cross9 ok10

private def batch8 : List Entry := [
  (64,0x1fffffffffffe000020010007ffcfff87ffc800c000fc38000000000000000ffbe00000,⟨[(32,-8,-16),(32,-8,-12),(32,-6,-16),(32,-6,-12)],18136,36661⟩),
  (65,0x1fffffffffffe000000000007ffcfff97ffd020c000fc3c000000000000000fffe00000,⟨[(32,-6,-16),(32,-6,-12),(32,-4,-16),(32,-4,-12)],21602,36277⟩),
  (66,0x1fffffffffffe000000002007ffffff9fffd920c000fe3fb00000000000000ffff80000,⟨[(32,-4,-16),(32,-4,-12),(32,0,-16),(32,0,-12)],25068,36000⟩),
  (67,0x1fffffffffffe00037fc32ce7ffcfff87ffd924c0009800000000000000000de3e00000,⟨[(32,-8,-12),(32,-8,-8),(32,-4,-12),(32,-4,-8)],18136,35100⟩),
  (68,0x1fffffffffffe000000002007ffcfff97ffd020c0009800000000000000000febe00000,⟨[(32,-4,-12),(32,-4,-11),(32,-2,-12),(32,-2,-11)],25068,34410⟩),
  (69,0x1fffffffffffe000000002007ffcfff97ffd820c0009800000000000000000de3e00000,⟨[(32,-4,-11),(32,-4,-10),(32,-2,-11),(32,-2,-10)],25068,34074⟩),
  (70,0x1fffffffffffe000210023007ffcfff97ffd820c0009000000000000000000dc3e00000,⟨[(32,-4,-10),(32,-4,-8),(32,-2,-10),(32,-2,-8)],25068,33764⟩),
  (71,0x1fffffffffffe000c00002007ffefff9ffff920c0009808000000000000000ffbe00000,⟨[(32,-2,-12),(32,-2,-8),(32,0,-12),(32,0,-8)],28534,34235⟩)]
private def group8 : List Entry := batch8 ++ group9
private theorem cross8 : cross batch8 group8 = true := by decide +kernel
private theorem ok8 : Sound group8 :=
  combine (rows := batch8) (cols := group9) cross8 ok9

private def batch7 : List Entry := [
  (56,0x1fffffffffffe000000000007ffffffffffd820f000ffffffe5f0000000000fffff0000,⟨[(32,-4,-32),(32,-4,-16),(32,0,-32),(32,0,-16)],25068,45432⟩),
  (57,0x1fffffffffffe80026ff9c207ffc7fd836f4000e000fc00000000000000000fc3400000,⟨[(32,-16,-16),(32,-16,-14),(32,-14,-16),(32,-14,-14)],4272,39192⟩),
  (58,0x1fffffffffffe00022ff18207ffc7ff836f4000c000fc20000000000000000fe3c00000,⟨[(32,-14,-16),(32,-14,-14),(32,-12,-16),(32,-12,-14)],7738,38419⟩),
  (59,0x1fffffffffffe00002bc10007ffc7ff87ef4000c000fc38000000000000000ff3c00000,⟨[(32,-12,-16),(32,-12,-14),(32,-10,-16),(32,-10,-14)],11204,37736⟩),
  (60,0x1fffffffffffe00000a410007ffcfff87ff4900c000fc38000000000000000ffbe00000,⟨[(32,-10,-16),(32,-10,-14),(32,-8,-16),(32,-8,-14)],14670,37149⟩),
  (61,0x1fffffffffffec0037ff9c21fffc7fd836f4603c000f800000000000000000c02400000,⟨[(32,-16,-14),(32,-16,-12),(32,-12,-14),(32,-12,-12)],4272,38419⟩),
  (62,0x1fffffffffffe00027fe18427ffcfff87ff4904c000f800000000000000000fe3c00000,⟨[(32,-12,-14),(32,-12,-12),(32,-8,-14),(32,-8,-12)],11204,36933⟩),
  (63,0x1ffffffffffffe003fffbc67fffc7ff87ff4fffc000d800000000000000000802400000,⟨[(32,-16,-12),(32,-16,-8),(32,-8,-12),(32,-8,-8)],4272,37736⟩)]
private def group7 : List Entry := batch7 ++ group8
private theorem cross7 : cross batch7 group7 = true := by decide +kernel
private theorem ok7 : Sound group7 :=
  combine (rows := batch7) (cols := group8) cross7 ok8

private def batch6 : List Entry := [
  (48,0x1fffffffffffe000000200007ffc7ff876f4000e000fe3fb40000000000000ffbe00000,⟨[(32,-13,-20),(32,-13,-18),(32,-12,-20),(32,-12,-18)],9471,39913⟩),
  (49,0x1fffffffffffe000000f08007ffc7ff836f4000e000fc3c000000000000000ffbe00000,⟨[(32,-14,-18),(32,-14,-17),(32,-12,-18),(32,-12,-17)],7738,39294⟩),
  (50,0x1fffffffffffe00000af08007ffc7ff836f4000e000fc38000000000000000ff3c00000,⟨[(32,-14,-17),(32,-14,-16),(32,-12,-17),(32,-12,-16)],7738,38846⟩),
  (51,0x1fffffffffffe000000000007ffffff97ff4000f800fffffff1e0000000000ffffa0000,⟨[(32,-12,-32),(32,-12,-24),(32,-8,-32),(32,-8,-24)],11204,46819⟩),
  (52,0x1fffffffffffe000000000007ffefff87ff4000f000ffffff01c0000000000ffff00000,⟨[(32,-12,-24),(32,-12,-20),(32,-8,-24),(32,-8,-20)],11204,41762⟩),
  (53,0x1fffffffffffe000000000007ffcfff87ff4800e000fe3ff40000000000000fffe00000,⟨[(32,-12,-20),(32,-12,-18),(32,-8,-20),(32,-8,-18)],11204,39598⟩),
  (54,0x1fffffffffffe000000c00007ffcfff87ff4800e000fc3f000000000000000ffbe00000,⟨[(32,-12,-18),(32,-12,-16),(32,-8,-18),(32,-8,-16)],11204,38627⟩),
  (55,0x1fffffffffffe000000000007ffffffd7ffd900f800ffffffe1f0000000000ffffe0000,⟨[(32,-8,-32),(32,-8,-16),(32,-4,-32),(32,-4,-16)],18136,45957⟩)]
private def group6 : List Entry := batch6 ++ group7
private theorem cross6 : cross batch6 group6 = true := by decide +kernel
private theorem ok6 : Sound group6 :=
  combine (rows := batch6) (cols := group7) cross6 ok7

private def batch5 : List Entry := [
  (40,0x1fffffffffffe000000000007ffcfff87ef4000f000ffffff01c0000000000fffe00000,⟨[(32,-14,-24),(32,-14,-22),(32,-12,-24),(32,-12,-22)],7738,42380⟩),
  (41,0x1fffffffffffe000000080007ffc7fd836c0000f000ffbff60000000000000fffe00000,⟨[(32,-16,-22),(32,-16,-21),(32,-15,-22),(32,-15,-21)],4272,42000⟩),
  (42,0x1fffffffffffe000000000007ffc7ff836e0000f000ffbffe0000000000000fffe00000,⟨[(32,-15,-22),(32,-15,-21),(32,-14,-22),(32,-14,-21)],6005,41630⟩),
  (43,0x1fffffffffffe000000000007ffcfff876f4000f000ffbffe0000000000000fffe00000,⟨[(32,-14,-22),(32,-14,-21),(32,-12,-22),(32,-12,-21)],7738,41280⟩),
  (44,0x1fffffffffffe000000184007ffc7ff836e0000f000ff3ff40000000000000ffbe00000,⟨[(32,-16,-21),(32,-16,-20),(32,-14,-21),(32,-14,-20)],4272,41485⟩),
  (45,0x1fffffffffffe000000000007ffcfff876f4000e000ff3ff40000000000000fffe00000,⟨[(32,-14,-21),(32,-14,-20),(32,-12,-21),(32,-12,-20)],7738,40756⟩),
  (46,0x1fffffffffffe00022bf8c007ffc7ff836f0000e000fe3f840000000000000ffbe00000,⟨[(32,-16,-20),(32,-16,-16),(32,-14,-20),(32,-14,-16)],4272,40988⟩),
  (47,0x1fffffffffffe000000300007ffc7ff836f4000e000fe3fa40000000000000ffbe00000,⟨[(32,-14,-20),(32,-14,-18),(32,-13,-20),(32,-13,-18)],7738,40250⟩)]
private def group5 : List Entry := batch5 ++ group6
private theorem cross5 : cross batch5 group5 = true := by decide +kernel
private theorem ok5 : Sound group5 :=
  combine (rows := batch5) (cols := group6) cross5 ok6

private def batch4 : List Entry := [
  (32,0x40001fffffffffff800000c8b7fffff003f0000000000ff5ffffff000005fff,⟨[(32,-22,24),(32,-22,28),(32,-20,24),(32,-20,28)],0,47875⟩),
  (33,0x40001fffffffffff800003d8fffffff001f0000000000975ffffff000005fff,⟨[(32,-20,24),(32,-20,26),(32,-16,24),(32,-16,26)],0,45826⟩),
  (34,0x1fffffffffff800003d9fffffff003f0000000000ff7ffffff000007fff,⟨[(32,-20,26),(32,-20,28),(32,-16,26),(32,-16,28)],0,46990⟩),
  (35,0x1fffffffffff800003f9fffffff007f0000000004fffffffff00000ffff,⟨[(32,-24,28),(32,-24,32),(32,-16,28),(32,-16,32)],0,51225⟩),
  (36,0x1fffffffffffe000000000007ffefff87ef0000f800fffffff1e0000000000ffff80000,⟨[(32,-16,-32),(32,-16,-28),(32,-12,-32),(32,-12,-28)],4272,48000⟩),
  (37,0x1fffffffffffe000000000007ffcfff87ef4000f000ffffffe1c0000000000ffff00000,⟨[(32,-16,-28),(32,-16,-24),(32,-12,-28),(32,-12,-24)],4272,45432⟩),
  (38,0x1fffffffffffe000000080007ffc7ff836c0000f000ffffff8180000000000fffe00000,⟨[(32,-16,-24),(32,-16,-22),(32,-15,-24),(32,-15,-22)],4272,43082⟩),
  (39,0x1fffffffffffe000000000007ffcfff836e0000f000ffffff0180000000000fffe00000,⟨[(32,-15,-24),(32,-15,-22),(32,-14,-24),(32,-14,-22)],6005,42721⟩)]
private def group4 : List Entry := batch4 ++ group5
private theorem cross4 : cross batch4 group4 = true := by decide +kernel
private theorem ok4 : Sound group4 :=
  combine (rows := batch4) (cols := group5) cross4 ok5

private def batch3 : List Entry := [
  (24,0x8000030c0001fffffffffff8000000897fffff007f0000000004ff5ffffff000001fff,⟨[(32,-28,26),(32,-28,28),(32,-24,26),(32,-24,28)],0,50912⟩),
  (25,0x40001fffffffffff8000000897fffff007f0000000006fffffffff000007fff,⟨[(32,-28,28),(32,-28,32),(32,-24,28),(32,-24,32)],0,53217⟩),
  (26,0x1c000effc7001fffffffffff8000004896fffff001f00000000000601b82ff000001ffb,⟨[(32,-24,16),(32,-24,20),(32,-20,16),(32,-20,20)],0,44722⟩),
  (27,0x8000cffc3001fffffffffff80000048b7fffff001f00000000009711fbfff000001fff,⟨[(32,-24,20),(32,-24,24),(32,-20,20),(32,-20,24)],0,46648⟩),
  (28,0x8000cffc7001fffffffffff800003d8bffffff001f00000000008719fffff000001fff,⟨[(32,-20,16),(32,-20,24),(32,-16,16),(32,-16,24)],0,44722⟩),
  (29,0x10c0001fffffffffff8000000897fffff003f0000000000bf5dfffff000001fff,⟨[(32,-24,24),(32,-24,26),(32,-23,24),(32,-23,26)],0,47708⟩),
  (30,0x40001fffffffffff8000000897fffff003f0000000004ff5ffffff000005fff,⟨[(32,-24,26),(32,-24,28),(32,-23,26),(32,-23,28)],0,48827⟩),
  (31,0xc0001fffffffffff8000004897fffff003f0000000000ff5ffffff000005fff,⟨[(32,-23,24),(32,-23,28),(32,-22,24),(32,-22,28)],0,48343⟩)]
private def group3 : List Entry := batch3 ++ group4
private theorem cross3 : cross batch3 group3 = true := by decide +kernel
private theorem ok3 : Sound group3 :=
  combine (rows := batch3) (cols := group4) cross3 ok4

private def batch2 : List Entry := [
  (16,0x1ff1ffffffffff803fffffe7fff86bc816f4fffe007d000000000000100000000000000,⟨[(32,-32,-8),(32,-32,0),(32,-16,-8),(32,-16,0)],0,45957⟩),
  (17,0x1fe00fffff71ffa63fffffff8f8000000035fffc00f8000000000000188000000000000,⟨[(32,-32,0),(32,-32,8),(32,-24,0),(32,-24,8)],0,45957⟩),
  (18,0x1fe00ffffff3ffeeffffffffbfa82bc816fffffc0070000000000000180000000000000,⟨[(32,-24,0),(32,-24,8),(32,-16,0),(32,-16,8)],0,40793⟩),
  (19,0x1f800fffff307fffffffffff83a82bc816fffffc01f0000000000040188001000000100,⟨[(32,-32,8),(32,-32,12),(32,-16,8),(32,-16,12)],0,46819⟩),
  (20,0x1f000fffff101fffffffffff80000bc8b7fffff801f00000000000401980030000007fb,⟨[(32,-32,12),(32,-32,16),(32,-16,12),(32,-16,16)],0,48000⟩),
  (21,0x1d000fffdf001fffffffffff8000000096fffff007f0000000004ff11fbfff000001fff,⟨[(32,-32,16),(32,-32,24),(32,-24,16),(32,-24,24)],0,51225⟩),
  (22,0x1c000effc1001fffffffffff8000000097fffff00ff0000000006fffffffff000005fff,⟨[(32,-32,24),(32,-32,32),(32,-28,24),(32,-28,32)],0,55426⟩),
  (23,0x800087ec1001fffffffffff8000000096fffff007f0000000004ff5dfffff000001fff,⟨[(32,-28,24),(32,-28,26),(32,-24,24),(32,-24,26)],0,49840⟩)]
private def group2 : List Entry := batch2 ++ group3
private theorem cross2 : cross batch2 group2 = true := by decide +kernel
private theorem ok2 : Sound group2 :=
  combine (rows := batch2) (cols := group3) cross2 ok3

private def batch1 : List Entry := [
  (8,0x1fffffffffffe000000000007ffcfff876c0000fc00fffffff1e0000000000ffff80000,⟨[(32,-20,-32),(32,-20,-28),(32,-16,-32),(32,-16,-28)],0,49478⟩),
  (9,0x1fffffffffffe000000000007ffcfff836c0000f800ffffffe1c0000000000ffff00000,⟨[(32,-20,-28),(32,-20,-26),(32,-16,-28),(32,-16,-26)],0,46990⟩),
  (10,0x1fffffffffffe000000080007ffc7ff836c0000f000ffffffc1c0000000000ffff00000,⟨[(32,-20,-26),(32,-20,-24),(32,-16,-26),(32,-16,-24)],0,45826⟩),
  (11,0x1ffffffffffffc0037ff9c007ffc7fd81400000f000ffffffc100000000000fffe00000,⟨[(32,-24,-24),(32,-24,-16),(32,-20,-24),(32,-20,-16)],0,46648⟩),
  (12,0x1fffffffffffe80026ff9c007ffc7fd836c0000f000ffffff8180000000000fffe00000,⟨[(32,-20,-24),(32,-20,-16),(32,-16,-24),(32,-16,-16)],0,44722⟩),
  (13,0x1fffffffffffff003ffffc207ff86b800000000f006fc00040000000000000c02000000,⟨[(32,-32,-16),(32,-32,-8),(32,-24,-16),(32,-24,-8)],0,48000⟩),
  (14,0x1ffffffffffffe003fffbc207ffc7fd816e0000f000fc00040000000000000fc2400000,⟨[(32,-24,-16),(32,-24,-12),(32,-16,-16),(32,-16,-12)],0,43082⟩),
  (15,0x1ffffffffffffe003ffffc61fff87fc816f4243e000f800000000000000000800000000,⟨[(32,-24,-12),(32,-24,-8),(32,-16,-12),(32,-16,-8)],0,41762⟩)]
private def group1 : List Entry := batch1 ++ group2
private theorem cross1 : cross batch1 group1 = true := by decide +kernel
private theorem ok1 : Sound group1 :=
  combine (rows := batch1) (cols := group2) cross1 ok2

private def batch0 : List Entry := [
  (0,0x1ffffffffffffc0036bf84007ffc7fc80000000fe00fffffffde0000000000ffff00000,⟨[(32,-32,-32),(32,-32,-24),(32,-28,-32),(32,-28,-24)],0,55426⟩),
  (1,0x1fffffffffffe80022af84007ffc7fc81000000fe00fffffffde0000000000ffff00000,⟨[(32,-28,-32),(32,-28,-24),(32,-24,-32),(32,-24,-24)],0,53217⟩),
  (2,0x1ffffffffffffe003fffbc007ffc7fc80000000fc00fffffff100000000000ffbe00000,⟨[(32,-32,-24),(32,-32,-16),(32,-24,-24),(32,-24,-16)],0,51225⟩),
  (3,0x1fffffffffffe000000000007ffc7fd81400000fc00fffffff9e0000000000ffff00000,⟨[(32,-24,-32),(32,-24,-28),(32,-22,-32),(32,-22,-28)],0,51225⟩),
  (4,0x1fffffffffffe000000180007ffc7fc81000000f800fffffff1c0000000000ffff00000,⟨[(32,-24,-28),(32,-24,-24),(32,-23,-28),(32,-23,-24)],0,48827⟩),
  (5,0x1fffffffffffe000000180007ffc7fc81400000f800ffffffe1c0000000000ffff00000,⟨[(32,-23,-28),(32,-23,-24),(32,-22,-28),(32,-22,-24)],0,48343⟩),
  (6,0x1fffffffffffe000000000007ffcffd83600000fc00fffffff1e0000000000ffff00000,⟨[(32,-22,-32),(32,-22,-28),(32,-20,-32),(32,-20,-28)],0,50319⟩),
  (7,0x1fffffffffffe000000080007ffc7fd81600000f800ffffffe1c0000000000ffff00000,⟨[(32,-22,-28),(32,-22,-24),(32,-20,-28),(32,-20,-24)],0,47875⟩)]
private def group0 : List Entry := batch0 ++ group1
private theorem cross0 : cross batch0 group0 = true := by decide +kernel
private theorem ok0 : Sound group0 :=
  combine (rows := batch0) (cols := group1) cross0 ok1

private theorem partition_eq : group0.map (fun a => a.2.2) = regions true cuts := by decide +kernel
private theorem assigned : group0.all (fitsGraph graph) = true := by decide +kernel

theorem limit : Limit true := certify ok0 partition_eq assigned capacity

end EpsNets3D.Transversals.GreedyCap.Mutual
