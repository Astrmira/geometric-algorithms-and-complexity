module

public import EpsNetsAnalysis.Transversals.Remaining.Deck

@[expose] public section
namespace EpsNets3D.Transversals.Packed
open Window
set_option maxRecDepth 32000
set_option maxHeartbeats 24000000

-- 叶子仅执行窗口计数，非叶子由两个分支的结论合成。

private def s0 : State := start deck

private def s1 : State := pick deck (pick deck s0 43) 44
private def t1 : Tree := .leaf
private theorem c1 : Closed deck s1 :=
  close_tree t1 (by decide +kernel)

private def s2 : State := deny s0 43 44

private def s3 : State := pick deck (pick deck s2 52) 53
private def t3 : Tree := .leaf
private theorem c3 : Closed deck s3 :=
  close_tree t3 (by decide +kernel)

private def s4 : State := deny s2 52 53

private def s5 : State := pick deck (pick deck s4 46) 47
private def t5 : Tree := .leaf
private theorem c5 : Closed deck s5 :=
  close_tree t5 (by decide +kernel)

private def s6 : State := deny s4 46 47

private def s7 : State := pick deck (pick deck s6 54) 55
private def t7 : Tree := .leaf
private theorem c7 : Closed deck s7 :=
  close_tree t7 (by decide +kernel)

private def s8 : State := deny s6 54 55

private def s9 : State := pick deck (pick deck s8 114) 115
private def t9 : Tree := .leaf
private theorem c9 : Closed deck s9 :=
  close_tree t9 (by decide +kernel)

private def s10 : State := deny s8 114 115

private def s11 : State := pick deck (pick deck s10 70) 71
private def t11 : Tree := .leaf
private theorem c11 : Closed deck s11 :=
  close_tree t11 (by decide +kernel)

private def s12 : State := deny s10 70 71

private def s13 : State := pick deck (pick deck s12 35) 36
private def t13 : Tree := .leaf
private theorem c13 : Closed deck s13 :=
  close_tree t13 (by decide +kernel)

private def s14 : State := deny s12 35 36

private def s15 : State := pick deck (pick deck s14 29) 30
private def t15 : Tree := .leaf
private theorem c15 : Closed deck s15 :=
  close_tree t15 (by decide +kernel)

private def s16 : State := deny s14 29 30

private def s17 : State := pick deck (pick deck s16 0) 1
private def t17 : Tree := .leaf
private theorem c17 : Closed deck s17 :=
  close_tree t17 (by decide +kernel)

private def s18 : State := deny s16 0 1

private def s19 : State := pick deck (pick deck s18 75) 76
private def t19 : Tree := .leaf
private theorem c19 : Closed deck s19 :=
  close_tree t19 (by decide +kernel)

private def s20 : State := deny s18 75 76

private def s21 : State := pick deck (pick deck s20 19) 20
private def t21 : Tree := .leaf
private theorem c21 : Closed deck s21 :=
  close_tree t21 (by decide +kernel)

private def s22 : State := deny s20 19 20

private def s23 : State := pick deck (pick deck s22 112) 113
private def t23 : Tree := .leaf
private theorem c23 : Closed deck s23 :=
  close_tree t23 (by decide +kernel)

private def s24 : State := deny s22 112 113

private def s25 : State := pick deck (pick deck s24 27) 28
private def t25 : Tree := .leaf
private theorem c25 : Closed deck s25 :=
  close_tree t25 (by decide +kernel)

private def s26 : State := deny s24 27 28

private def s27 : State := pick deck (pick deck s26 83) 84
private def t27 : Tree := .leaf
private theorem c27 : Closed deck s27 :=
  close_tree t27 (by decide +kernel)

private def s28 : State := deny s26 83 84

private def s29 : State := pick deck (pick deck s28 77) 78
private def t29 : Tree := .leaf
private theorem c29 : Closed deck s29 :=
  close_tree t29 (by decide +kernel)

private def s30 : State := deny s28 77 78

private def s31 : State := pick deck (pick deck s30 41) 42
private def t31 : Tree := .leaf
private theorem c31 : Closed deck s31 :=
  close_tree t31 (by decide +kernel)

private def s32 : State := deny s30 41 42

private def s33 : State := pick deck (pick deck s32 60) 61
private def t33 : Tree := .leaf
private theorem c33 : Closed deck s33 :=
  close_tree t33 (by decide +kernel)

private def s34 : State := deny s32 60 61

private def s35 : State := pick deck (pick deck s34 21) 22
private def t35 : Tree := .leaf
private theorem c35 : Closed deck s35 :=
  close_tree t35 (by decide +kernel)

private def s36 : State := deny s34 21 22

private def s37 : State := pick deck (pick deck s36 53) 54
private def t37 : Tree := (.node 74 76 .leaf (.node 81 82 .leaf .leaf))
private theorem c37 : Closed deck s37 :=
  close_tree t37 (by decide +kernel)

private def s38 : State := deny s36 53 54

private def s39 : State := pick deck (pick deck s38 42) 43
private def t39 : Tree := (.node 49 52 .leaf (.node 48 52 (.node 132 133 .leaf (.node 56 58 .leaf (.node 57 58 .leaf .leaf))) (.node 79 83 .leaf (.node 86 91 .leaf .leaf))))
private theorem c39 : Closed deck s39 :=
  close_tree t39 (by decide +kernel)

private def s40 : State := deny s38 42 43

private def s41 : State := pick deck (pick deck s40 44) 46
private def t41 : Tree := (.node 74 75 .leaf (.node 81 82 .leaf .leaf))
private theorem c41 : Closed deck s41 :=
  close_tree t41 (by decide +kernel)

private def s42 : State := deny s40 44 46

private def s43 : State := pick deck (pick deck s42 90) 92
private def t43 : Tree := (.node 0 2 .leaf (.node 127 128 .leaf (.node 125 126 .leaf (.node 64 66 (.node 113 114 .leaf (.node 117 119 .leaf (.node 111 113 .leaf (.node 36 38 .leaf (.node 74 76 .leaf .leaf))))) (.node 65 67 .leaf (.node 36 38 (.node 23 27 .leaf .leaf) (.node 88 93 (.node 49 52 .leaf (.node 55 56 .leaf .leaf)) (.node 96 98 (.node 49 52 .leaf (.node 55 56 .leaf .leaf)) (.node 13 15 .leaf (.node 23 27 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 23 25 .leaf (.node 104 106 .leaf (.node 94 96 .leaf (.node 104 105 .leaf .leaf)))))))))))))))))
private theorem c43 : Closed deck s43 :=
  close_tree t43 (by decide +kernel)

private def s44 : State := deny s42 90 92

private def s45 : State := pick deck (pick deck s44 90) 91
private def t45 : Tree := (.node 96 98 (.node 23 24 .leaf (.node 36 38 .leaf (.node 127 128 .leaf (.node 125 126 .leaf .leaf)))) (.node 61 62 .leaf (.node 36 38 .leaf (.node 127 128 .leaf (.node 125 126 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 65 67 .leaf (.node 64 66 .leaf (.node 74 76 .leaf (.node 74 75 .leaf (.node 77 79 .leaf .leaf)))))))))))))))
private theorem c45 : Closed deck s45 :=
  close_tree t45 (by decide +kernel)

private def s46 : State := deny s44 90 91

private def s47 : State := pick deck (pick deck s46 82) 84
private def t47 : Tree := (.node 127 128 .leaf (.node 125 126 .leaf (.node 36 38 (.node 113 114 .leaf (.node 49 52 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 0 2 .leaf (.node 6 8 .leaf .leaf)))))) (.node 0 2 .leaf (.node 6 8 .leaf (.node 46 51 .leaf (.node 65 67 .leaf (.node 25 27 .leaf (.node 23 27 .leaf (.node 23 25 .leaf .leaf))))))))))
private theorem c47 : Closed deck s47 :=
  close_tree t47 (by decide +kernel)

private def s48 : State := deny s46 82 84

private def s49 : State := pick deck (pick deck s48 34) 35
private def t49 : Tree := (.node 125 126 .leaf (.node 127 128 .leaf (.node 117 119 .leaf (.node 120 121 .leaf (.node 112 114 (.node 56 61 .leaf (.node 63 64 .leaf (.node 119 121 .leaf (.node 119 120 .leaf (.node 122 124 (.node 67 69 .leaf .leaf) (.node 23 24 .leaf (.node 22 23 .leaf .leaf))))))) (.node 49 52 .leaf (.node 68 69 .leaf (.node 48 52 .leaf (.node 66 69 (.node 119 121 .leaf .leaf) (.node 65 67 .leaf (.node 55 56 .leaf (.node 75 79 (.node 48 49 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 47 50 .leaf .leaf))))) (.node 30 31 .leaf (.node 86 91 .leaf (.node 83 88 .leaf .leaf)))))))))))))))
private theorem c49 : Closed deck s49 :=
  close_tree t49 (by decide +kernel)

private def s50 : State := deny s48 34 35

private def s51 : State := pick deck (pick deck s50 85) 86
private def t51 : Tree := (.node 49 52 .leaf (.node 5 8 (.node 22 23 .leaf (.node 27 29 .leaf (.node 67 69 .leaf .leaf))) (.node 22 23 .leaf (.node 27 29 .leaf (.node 74 76 .leaf (.node 81 82 (.node 13 15 .leaf (.node 67 69 .leaf .leaf)) (.node 74 75 (.node 19 21 .leaf (.node 6 8 .leaf (.node 71 72 .leaf .leaf))) (.node 36 38 .leaf (.node 67 69 .leaf (.node 125 126 .leaf (.node 127 128 .leaf .leaf)))))))))))
private theorem c51 : Closed deck s51 :=
  close_tree t51 (by decide +kernel)

private def s52 : State := deny s50 85 86

private def s53 : State := pick deck (pick deck s52 82) 83
private def t53 : Tree := (.node 127 128 .leaf (.node 125 126 .leaf (.node 36 38 (.node 113 114 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 95 96 .leaf .leaf)))) (.node 78 79 .leaf (.node 46 51 .leaf (.node 65 67 .leaf .leaf))))))
private theorem c53 : Closed deck s53 :=
  close_tree t53 (by decide +kernel)

private def s54 : State := deny s52 82 83

private def s55 : State := pick deck (pick deck s54 71) 72
private def t55 : Tree := (.node 57 58 (.node 19 21 (.node 78 82 .leaf (.node 106 107 .leaf .leaf)) (.node 127 128 .leaf (.node 125 126 .leaf (.node 78 82 (.node 4 6 .leaf (.node 41 43 .leaf .leaf)) (.node 117 119 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 52 54 .leaf (.node 1 3 .leaf (.node 36 37 .leaf (.node 39 41 .leaf (.node 87 90 .leaf (.node 5 6 .leaf (.node 4 5 .leaf (.node 4 6 .leaf .leaf))))))))))))))) (.node 19 21 (.node 24 26 (.node 106 107 .leaf .leaf) (.node 106 107 .leaf .leaf)) (.node 127 128 .leaf (.node 125 126 .leaf (.node 74 75 .leaf (.node 74 76 .leaf (.node 77 79 (.node 4 6 .leaf (.node 57 61 .leaf .leaf)) (.node 1 3 .leaf (.node 96 98 (.node 4 6 .leaf .leaf) (.node 68 69 .leaf (.node 84 85 .leaf (.node 95 96 .leaf (.node 36 37 (.node 106 107 .leaf (.node 43 46 .leaf (.node 47 48 .leaf (.node 5 6 .leaf (.node 4 5 .leaf (.node 4 6 .leaf .leaf)))))) (.node 39 41 .leaf (.node 38 39 (.node 4 5 .leaf .leaf) (.node 5 6 .leaf (.node 4 5 .leaf (.node 4 6 (.node 115 116 .leaf (.node 111 112 .leaf (.node 106 107 .leaf (.node 105 107 .leaf (.node 100 102 .leaf .leaf))))) (.node 111 113 .leaf (.node 104 106 (.node 117 119 .leaf (.node 120 121 .leaf (.node 48 52 .leaf (.node 22 24 .leaf (.node 23 25 .leaf .leaf))))) (.node 111 112 .leaf (.node 60 62 .leaf (.node 92 93 .leaf (.node 64 66 (.node 113 114 .leaf (.node 117 119 .leaf (.node 101 102 (.node 36 38 .leaf .leaf) (.node 81 82 (.node 26 27 .leaf (.node 22 25 .leaf .leaf)) (.node 69 74 .leaf (.node 76 77 .leaf (.node 101 103 .leaf (.node 63 69 .leaf (.node 61 62 .leaf (.node 54 59 .leaf .leaf)))))))))) (.node 59 60 .leaf (.node 65 67 .leaf (.node 43 46 (.node 108 110 .leaf .leaf) (.node 47 48 .leaf (.node 39 42 .leaf (.node 113 114 .leaf (.node 115 116 .leaf (.node 117 119 .leaf (.node 120 121 .leaf (.node 110 111 .leaf (.node 112 116 (.node 119 120 .leaf (.node 63 64 (.node 78 82 .leaf .leaf) (.node 67 69 .leaf (.node 58 59 (.node 78 82 .leaf .leaf) (.node 22 24 .leaf (.node 26 27 .leaf (.node 22 25 .leaf .leaf))))))) (.node 104 105 .leaf (.node 99 100 .leaf (.node 22 24 .leaf (.node 26 27 .leaf (.node 25 30 .leaf .leaf))))))))))))))))))))))))))))))))))))))))
private theorem c55 : Closed deck s55 :=
  close_tree t55 (by decide +kernel)

private def s56 : State := deny s54 71 72

private def s57 : State := pick deck (pick deck s56 74) 76
private def t57 : Tree := (.node 6 8 .leaf (.node 127 128 .leaf (.node 125 126 .leaf (.node 36 38 .leaf (.node 25 27 .leaf (.node 23 27 .leaf .leaf))))))
private theorem c57 : Closed deck s57 :=
  close_tree t57 (by decide +kernel)

private def s58 : State := deny s56 74 76

private def s59 : State := pick deck (pick deck s58 125) 126
private def t59 : Tree := (.node 18 20 .leaf (.node 57 58 .leaf (.node 39 40 .leaf .leaf)))
private theorem c59 : Closed deck s59 :=
  close_tree t59 (by decide +kernel)

private def s60 : State := deny s58 125 126

private def s61 : State := pick deck (pick deck s60 127) 128
private def t61 : Tree := (.node 57 58 (.node 81 82 .leaf (.node 87 88 .leaf .leaf)) (.node 26 28 .leaf (.node 22 24 (.node 71 73 .leaf (.node 121 125 .leaf (.node 119 125 .leaf (.node 64 66 .leaf .leaf)))) (.node 50 51 (.node 111 113 .leaf (.node 81 82 .leaf .leaf)) (.node 121 125 .leaf (.node 119 125 .leaf (.node 18 20 .leaf (.node 64 66 .leaf (.node 73 74 .leaf (.node 111 113 .leaf (.node 72 74 .leaf .leaf)))))))))))
private theorem c61 : Closed deck s61 :=
  close_tree t61 (by decide +kernel)

private def s62 : State := deny s60 127 128

private def s63 : State := pick deck (pick deck s62 96) 98
private def t63 : Tree := (.node 23 24 .leaf (.node 104 105 (.node 45 50 .leaf .leaf) (.node 36 38 (.node 119 121 .leaf (.node 13 14 .leaf (.node 73 74 .leaf (.node 113 114 .leaf (.node 56 58 .leaf (.node 55 58 (.node 87 88 .leaf .leaf) (.node 77 79 .leaf (.node 122 124 .leaf .leaf)))))))) (.node 40 45 .leaf (.node 73 74 .leaf (.node 13 14 .leaf (.node 56 58 (.node 81 82 .leaf .leaf) (.node 55 58 (.node 87 88 .leaf (.node 119 121 .leaf (.node 117 119 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 113 114 .leaf (.node 81 82 .leaf (.node 132 133 .leaf (.node 70 72 .leaf .leaf))))))))) (.node 77 79 .leaf (.node 11 12 .leaf (.node 13 15 .leaf (.node 18 19 .leaf (.node 56 61 .leaf (.node 49 52 .leaf (.node 7 9 .leaf (.node 48 52 .leaf (.node 47 50 .leaf .leaf)))))))))))))))))
private theorem c63 : Closed deck s63 :=
  close_tree t63 (by decide +kernel)

private def s64 : State := deny s62 96 98

private def s65 : State := pick deck (pick deck s64 95) 96
private def t65 : Tree := (.node 36 38 .leaf (.node 7 11 .leaf (.node 77 79 .leaf (.node 40 45 .leaf .leaf))))
private theorem c65 : Closed deck s65 :=
  close_tree t65 (by decide +kernel)

private def s66 : State := deny s64 95 96

private def s67 : State := pick deck (pick deck s66 26) 28
private def t67 : Tree := (.node 120 121 .leaf (.node 49 52 .leaf (.node 48 52 (.node 132 133 .leaf (.node 56 58 .leaf (.node 57 58 .leaf .leaf))) (.node 31 36 (.node 106 107 .leaf (.node 64 66 .leaf (.node 68 69 .leaf (.node 65 67 .leaf .leaf)))) (.node 104 106 (.node 36 37 .leaf (.node 66 69 .leaf (.node 61 62 .leaf (.node 63 64 .leaf .leaf)))) (.node 112 114 (.node 56 61 .leaf (.node 119 121 .leaf (.node 63 64 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 72 73 .leaf (.node 105 108 .leaf (.node 108 110 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 58 59 .leaf .leaf))))))))))) (.node 36 37 (.node 108 110 .leaf (.node 108 109 .leaf (.node 110 113 .leaf (.node 110 112 .leaf .leaf)))) (.node 39 42 (.node 117 118 (.node 14 15 .leaf .leaf) (.node 47 50 .leaf (.node 75 79 .leaf .leaf))) (.node 66 69 (.node 119 121 .leaf (.node 113 118 .leaf .leaf)) (.node 68 69 .leaf (.node 65 67 .leaf (.node 55 56 .leaf (.node 108 110 .leaf (.node 72 73 .leaf (.node 108 109 .leaf (.node 75 79 (.node 48 49 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 83 88 .leaf (.node 86 91 .leaf .leaf)))))) (.node 110 113 .leaf (.node 119 121 .leaf (.node 122 123 .leaf (.node 1 3 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 124 125 .leaf (.node 57 58 .leaf (.node 56 58 .leaf (.node 39 41 .leaf (.node 110 112 (.node 50 53 .leaf .leaf) (.node 122 124 .leaf (.node 123 124 .leaf .leaf)))))))))))))))))))))))))))))
private theorem c67 : Closed deck s67 :=
  close_tree t67 (by decide +kernel)

private def s68 : State := deny s66 26 28

private def s69 : State := pick deck (pick deck s68 111) 113
private def t69 : Tree := (.node 45 50 .leaf (.node 0 2 .leaf (.node 24 26 (.node 71 73 .leaf (.node 100 102 .leaf .leaf)) (.node 7 11 .leaf (.node 56 58 .leaf (.node 45 47 .leaf (.node 30 31 .leaf (.node 31 32 .leaf (.node 77 79 .leaf (.node 74 75 .leaf (.node 63 64 .leaf (.node 65 67 .leaf .leaf))))))))))))
private theorem c69 : Closed deck s69 :=
  close_tree t69 (by decide +kernel)

private def s70 : State := deny s68 111 113

private def s71 : State := pick deck (pick deck s70 60) 62
private def t71 : Tree := (.node 117 119 .leaf (.node 81 82 (.node 13 15 .leaf .leaf) (.node 87 88 (.node 36 37 .leaf .leaf) (.node 31 36 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 104 105 .leaf (.node 132 133 .leaf (.node 78 82 .leaf (.node 78 81 .leaf (.node 105 108 .leaf (.node 101 104 .leaf (.node 65 67 .leaf (.node 68 69 .leaf (.node 66 69 .leaf .leaf)))))))))))))))
private theorem c71 : Closed deck s71 :=
  close_tree t71 (by decide +kernel)

private def s72 : State := deny s70 60 62

private def s73 : State := pick deck (pick deck s72 20) 21
private def t73 : Tree := (.node 68 69 .leaf (.node 31 36 (.node 108 110 .leaf (.node 64 66 .leaf (.node 43 45 .leaf (.node 65 67 .leaf .leaf)))) (.node 108 110 (.node 66 69 .leaf (.node 86 91 .leaf (.node 36 37 .leaf (.node 39 41 .leaf .leaf)))) (.node 122 123 .leaf (.node 66 69 (.node 119 121 .leaf .leaf) (.node 65 67 .leaf (.node 36 37 .leaf (.node 39 41 .leaf (.node 119 121 (.node 106 112 .leaf .leaf) (.node 115 117 (.node 49 52 .leaf .leaf) (.node 117 118 (.node 49 52 .leaf (.node 86 91 .leaf (.node 14 15 .leaf .leaf))) (.node 23 27 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 75 79 (.node 83 88 .leaf (.node 48 49 .leaf (.node 39 42 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf .leaf)))))) (.node 61 62 .leaf (.node 26 27 .leaf .leaf))))))))))))))))))
private theorem c73 : Closed deck s73 :=
  close_tree t73 (by decide +kernel)

private def s74 : State := deny s72 20 21

private def s75 : State := pick deck (pick deck s74 26) 27

private def s76 : State := pick deck (pick deck s75 119) 121
private def t76 : Tree := (.node 18 20 .leaf (.node 39 40 (.node 111 112 .leaf (.node 36 42 (.node 91 95 .leaf (.node 63 64 .leaf (.node 68 69 .leaf .leaf))) (.node 112 114 (.node 63 64 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 56 58 .leaf (.node 88 93 .leaf .leaf))))) (.node 63 64 .leaf (.node 68 69 .leaf (.node 91 95 (.node 42 44 .leaf (.node 66 69 .leaf (.node 67 69 .leaf .leaf))) (.node 75 79 (.node 67 69 .leaf .leaf) .leaf))))))) (.node 111 112 .leaf (.node 63 64 (.node 88 89 .leaf (.node 78 82 (.node 36 38 .leaf .leaf) (.node 14 18 .leaf (.node 66 69 (.node 88 90 .leaf .leaf) (.node 112 116 (.node 88 90 .leaf (.node 56 58 (.node 98 100 .leaf .leaf) .leaf)) (.node 88 90 .leaf .leaf)))))) (.node 21 24 (.node 68 69 .leaf (.node 112 114 (.node 67 69 .leaf .leaf) (.node 47 50 .leaf .leaf))) (.node 71 73 .leaf (.node 68 69 .leaf (.node 72 73 .leaf (.node 77 79 .leaf (.node 47 50 (.node 87 88 .leaf (.node 112 114 .leaf .leaf)) (.node 112 114 (.node 7 11 .leaf (.node 0 2 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 56 58 .leaf (.node 14 18 .leaf (.node 105 108 .leaf .leaf))))))) (.node 7 11 .leaf (.node 0 2 .leaf (.node 14 18 .leaf (.node 20 24 .leaf (.node 20 22 .leaf .leaf))))))))))))))))
private theorem c76 : Closed deck s76 :=
  close_tree t76 (by decide +kernel)

private def s77 : State := deny s75 119 121

private def s78 : State := pick deck (pick deck s77 71) 73
private def t78 : Tree := (.node 65 67 .leaf (.node 10 12 .leaf .leaf))
private theorem c78 : Closed deck s78 :=
  close_tree t78 (by decide +kernel)

private def s79 : State := deny s77 71 73

private def s80 : State := pick deck (pick deck s79 72) 73
private def t80 : Tree := .leaf
private theorem c80 : Closed deck s80 :=
  close_tree t80 (by decide +kernel)

private def s81 : State := deny s79 72 73

private def s82 : State := pick deck (pick deck s81 77) 79
private def t82 : Tree := (.node 36 37 .leaf (.node 57 61 .leaf (.node 4 6 .leaf (.node 49 51 .leaf (.node 49 52 .leaf (.node 72 74 .leaf .leaf))))))
private theorem c82 : Closed deck s82 :=
  close_tree t82 (by decide +kernel)

private def s83 : State := deny s81 77 79

private def s84 : State := pick deck (pick deck s83 68) 69
private def t84 : Tree := (.node 81 82 .leaf .leaf)
private theorem c84 : Closed deck s84 :=
  close_tree t84 (by decide +kernel)

private def s85 : State := deny s83 68 69

private def s86 : State := pick deck (pick deck s85 111) 112
private def t86 : Tree := (.node 11 12 .leaf (.node 19 21 .leaf (.node 23 24 .leaf (.node 63 64 .leaf .leaf))))
private theorem c86 : Closed deck s86 :=
  close_tree t86 (by decide +kernel)

private def s87 : State := deny s85 111 112

private def s88 : State := pick deck (pick deck s87 105) 108
private def t88 : Tree := (.node 64 66 (.node 56 58 (.node 78 82 (.node 49 52 .leaf (.node 48 52 .leaf (.node 36 38 .leaf .leaf))) (.node 87 90 (.node 22 23 .leaf (.node 36 37 .leaf (.node 88 93 .leaf .leaf))) (.node 113 118 .leaf (.node 49 52 .leaf (.node 48 52 (.node 109 112 .leaf .leaf) (.node 31 36 .leaf (.node 115 117 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 .leaf (.node 36 37 .leaf (.node 117 118 .leaf (.node 69 72 .leaf .leaf))))))))))))) (.node 81 82 (.node 36 37 .leaf (.node 39 41 .leaf .leaf)) (.node 88 89 .leaf (.node 113 118 (.node 55 56 .leaf (.node 109 115 .leaf .leaf)) (.node 36 37 (.node 109 112 .leaf .leaf) (.node 39 41 .leaf (.node 39 40 (.node 31 36 .leaf (.node 115 117 .leaf (.node 117 118 .leaf .leaf))) (.node 30 31 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 .leaf (.node 115 117 .leaf (.node 117 118 .leaf (.node 88 93 .leaf .leaf)))))))))))))) (.node 65 67 (.node 43 46 .leaf (.node 40 41 .leaf .leaf)) (.node 36 37 (.node 0 2 .leaf (.node 7 11 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 18 24 .leaf (.node 31 34 .leaf (.node 40 41 .leaf (.node 43 46 .leaf (.node 47 48 .leaf .leaf))))))))) (.node 43 46 (.node 81 82 .leaf (.node 39 41 .leaf (.node 39 40 (.node 31 36 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 55 56 .leaf (.node 79 83 .leaf (.node 75 79 (.node 48 49 .leaf (.node 51 53 .leaf .leaf)) .leaf))))))))) (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 .leaf (.node 30 31 .leaf (.node 0 2 .leaf (.node 7 11 .leaf .leaf))))))))) (.node 30 31 .leaf (.node 47 48 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 .leaf (.node 49 52 .leaf (.node 0 2 .leaf (.node 7 11 (.node 0 6 .leaf .leaf) (.node 31 32 (.node 34 36 .leaf (.node 40 41 .leaf .leaf)) (.node 59 60 .leaf (.node 57 58 (.node 78 82 .leaf (.node 52 54 .leaf .leaf)) (.node 56 58 (.node 78 82 .leaf (.node 87 90 .leaf .leaf)) (.node 55 56 .leaf (.node 132 134 .leaf (.node 88 93 (.node 11 13 .leaf (.node 61 62 .leaf (.node 24 30 .leaf (.node 21 23 .leaf (.node 20 23 .leaf (.node 19 23 .leaf .leaf)))))) (.node 88 89 .leaf (.node 86 87 .leaf (.node 87 88 .leaf (.node 24 30 .leaf (.node 21 23 .leaf (.node 18 19 .leaf (.node 13 17 .leaf .leaf))))))))))))))))))))))))))
private theorem c88 : Closed deck s88 :=
  close_tree t88 (by decide +kernel)

private def s89 : State := deny s87 105 108

private def s90 : State := pick deck (pick deck s89 110) 113
private def t90 : Tree := (.node 86 87 (.node 22 23 .leaf .leaf) (.node 115 117 (.node 56 58 (.node 78 82 .leaf .leaf) (.node 50 53 .leaf (.node 63 64 .leaf (.node 39 40 .leaf (.node 7 11 .leaf (.node 2 3 .leaf .leaf)))))) (.node 63 64 (.node 81 82 .leaf (.node 66 69 (.node 106 108 .leaf (.node 2 3 .leaf (.node 30 31 .leaf (.node 31 32 .leaf (.node 24 30 .leaf (.node 22 23 .leaf .leaf)))))) (.node 31 36 .leaf (.node 106 108 .leaf (.node 106 107 (.node 56 61 .leaf (.node 55 58 .leaf .leaf)) (.node 2 3 .leaf (.node 36 37 .leaf (.node 19 21 .leaf (.node 22 23 .leaf (.node 23 24 .leaf .leaf)))))))))) (.node 65 67 (.node 50 53 .leaf .leaf) (.node 2 3 (.node 106 107 .leaf (.node 31 36 .leaf (.node 78 82 .leaf (.node 50 53 .leaf (.node 56 58 .leaf (.node 98 100 .leaf .leaf)))))) (.node 50 53 (.node 81 82 .leaf (.node 106 108 .leaf .leaf)) (.node 56 58 (.node 81 82 .leaf (.node 87 90 .leaf (.node 61 62 .leaf (.node 31 36 .leaf (.node 106 107 .leaf (.node 106 108 .leaf .leaf)))))) (.node 30 31 .leaf (.node 106 107 .leaf (.node 106 108 .leaf (.node 31 32 .leaf (.node 24 30 .leaf (.node 22 23 .leaf (.node 36 37 .leaf (.node 61 62 .leaf (.node 39 41 .leaf (.node 39 40 .leaf (.node 38 44 .leaf (.node 19 21 .leaf (.node 23 24 .leaf (.node 81 82 .leaf (.node 80 81 .leaf .leaf))))))))))))))))))))))
private theorem c90 : Closed deck s90 :=
  close_tree t90 (by decide +kernel)

private def s91 : State := deny s89 110 113

private def s92 : State := pick deck (pick deck s91 64) 66

private def s93 : State := pick deck (pick deck s92 81) 82
private def t93 : Tree := (.node 13 15 (.node 56 58 (.node 72 78 .leaf (.node 87 90 .leaf .leaf)) (.node 36 37 .leaf (.node 39 41 .leaf .leaf))) (.node 36 37 .leaf (.node 39 41 .leaf (.node 56 58 (.node 49 52 .leaf (.node 48 52 .leaf (.node 72 78 .leaf .leaf))) .leaf))))
private theorem c93 : Closed deck s93 :=
  close_tree t93 (by decide +kernel)

private def s94 : State := deny s92 81 82

private def s95 : State := pick deck (pick deck s94 88) 89
private def t95 : Tree := .leaf
private theorem c95 : Closed deck s95 :=
  close_tree t95 (by decide +kernel)

private def s96 : State := deny s94 88 89

private def s97 : State := pick deck (pick deck s96 56) 58
private def t97 : Tree := (.node 87 88 (.node 36 37 .leaf (.node 13 15 (.node 22 23 .leaf (.node 21 23 .leaf .leaf)) (.node 49 52 .leaf (.node 90 93 .leaf .leaf)))) (.node 49 52 (.node 108 110 .leaf .leaf) (.node 48 52 (.node 95 98 (.node 88 90 .leaf (.node 87 90 .leaf (.node 108 109 .leaf (.node 78 81 .leaf (.node 78 82 .leaf .leaf))))) (.node 88 90 .leaf (.node 87 90 .leaf .leaf))) (.node 31 36 (.node 78 81 .leaf (.node 95 98 .leaf .leaf)) (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 (.node 88 90 .leaf (.node 87 90 .leaf .leaf)) (.node 17 18 .leaf (.node 95 98 (.node 36 37 (.node 78 81 .leaf .leaf) (.node 39 42 (.node 117 118 .leaf (.node 88 90 .leaf (.node 78 81 .leaf .leaf))) (.node 69 72 (.node 6 8 .leaf (.node 13 15 .leaf (.node 88 90 .leaf (.node 87 90 .leaf .leaf)))) (.node 61 62 .leaf (.node 61 63 .leaf (.node 88 90 .leaf (.node 87 90 .leaf (.node 78 81 .leaf (.node 78 82 .leaf .leaf))))))))) (.node 61 62 .leaf (.node 63 69 (.node 88 90 .leaf (.node 87 90 .leaf (.node 118 119 .leaf (.node 118 121 (.node 39 42 .leaf .leaf) .leaf)))) (.node 36 37 .leaf (.node 39 42 (.node 117 118 (.node 14 15 .leaf .leaf) (.node 88 90 .leaf .leaf)) (.node 88 90 .leaf (.node 87 90 .leaf .leaf)))))))))))))))
private theorem c97 : Closed deck s97 :=
  close_tree t97 (by decide +kernel)

private def s98 : State := deny s96 56 58
private def t98 : Tree := (.node 22 23 .leaf (.node 23 24 .leaf (.node 19 21 (.node 87 88 .leaf (.node 88 90 .leaf (.node 24 30 .leaf (.node 31 32 .leaf .leaf)))) (.node 17 18 .leaf (.node 31 36 (.node 30 34 .leaf (.node 32 34 .leaf .leaf)) (.node 87 88 (.node 21 23 .leaf (.node 36 37 .leaf (.node 47 48 .leaf .leaf))) (.node 88 93 (.node 4 6 (.node 13 15 (.node 112 116 .leaf (.node 78 82 .leaf (.node 72 74 .leaf .leaf))) (.node 78 82 .leaf (.node 69 74 .leaf .leaf))) (.node 13 15 (.node 98 100 (.node 106 112 .leaf (.node 109 112 .leaf .leaf)) (.node 106 112 .leaf (.node 109 112 .leaf .leaf))) (.node 36 37 .leaf (.node 39 40 .leaf (.node 7 9 .leaf (.node 9 15 (.node 109 111 (.node 17 19 (.node 63 69 .leaf (.node 55 56 .leaf (.node 32 38 (.node 2 5 .leaf .leaf) (.node 48 52 .leaf (.node 50 53 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))) (.node 63 69 .leaf (.node 55 56 .leaf .leaf))) (.node 78 82 .leaf (.node 78 81 .leaf .leaf))) (.node 63 69 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf .leaf)))))))))) (.node 36 37 .leaf (.node 39 40 .leaf (.node 39 41 .leaf (.node 30 31 .leaf (.node 63 69 (.node 118 119 .leaf (.node 118 121 (.node 11 12 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 18 20 .leaf (.node 88 90 .leaf (.node 16 18 .leaf .leaf)))))) .leaf)) (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf (.node 1 3 .leaf (.node 72 74 .leaf (.node 78 81 .leaf (.node 78 82 .leaf .leaf)))))))))))))))))))
private theorem c98 : Closed deck s98 :=
  close_tree t98 (by decide +kernel)
private theorem c96 : Closed deck s96 :=
  branch 56 58 (by decide) c97 c98
private theorem c94 : Closed deck s94 :=
  branch 88 89 (by decide) c95 c96
private theorem c92 : Closed deck s92 :=
  branch 81 82 (by decide) c93 c94

private def s99 : State := deny s91 64 66

private def s100 : State := pick deck (pick deck s99 65) 67
private def t100 : Tree := (.node 58 59 (.node 81 82 .leaf .leaf) (.node 55 56 (.node 81 82 .leaf .leaf) (.node 87 88 .leaf .leaf)))
private theorem c100 : Closed deck s100 :=
  close_tree t100 (by decide +kernel)

private def s101 : State := deny s99 65 67

private def s102 : State := pick deck (pick deck s101 22) 23
private def t102 : Tree := .leaf
private theorem c102 : Closed deck s102 :=
  close_tree t102 (by decide +kernel)

private def s103 : State := deny s101 22 23

private def s104 : State := pick deck (pick deck s103 23) 24
private def t104 : Tree := (.node 95 98 (.node 56 58 .leaf (.node 11 12 .leaf (.node 129 131 .leaf .leaf))) (.node 11 12 .leaf (.node 14 15 .leaf (.node 1 3 .leaf (.node 4 5 .leaf (.node 118 123 (.node 86 91 .leaf .leaf) .leaf))))))
private theorem c104 : Closed deck s104 :=
  close_tree t104 (by decide +kernel)

private def s105 : State := deny s103 23 24

private def s106 : State := pick deck (pick deck s105 21) 24
private def t106 : Tree := (.node 31 36 (.node 30 34 .leaf (.node 32 34 .leaf .leaf)) (.node 49 52 .leaf (.node 36 37 (.node 59 60 .leaf (.node 75 79 .leaf .leaf)) (.node 48 52 (.node 75 79 .leaf .leaf) (.node 55 56 .leaf (.node 39 42 (.node 117 118 (.node 14 15 .leaf (.node 86 91 .leaf .leaf)) (.node 47 50 (.node 36 40 (.node 118 119 .leaf (.node 18 19 .leaf (.node 17 19 .leaf (.node 16 19 .leaf (.node 17 18 .leaf .leaf))))) .leaf) (.node 36 40 (.node 118 119 .leaf (.node 75 79 (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 83 88 .leaf (.node 18 19 .leaf (.node 17 19 .leaf (.node 16 19 .leaf (.node 17 18 .leaf .leaf)))))))) (.node 18 19 .leaf (.node 17 19 .leaf (.node 16 19 .leaf (.node 17 18 .leaf .leaf)))))) (.node 30 31 .leaf (.node 75 79 (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf .leaf))) .leaf))))) (.node 18 19 .leaf (.node 17 19 .leaf (.node 16 19 .leaf (.node 17 18 .leaf (.node 75 79 (.node 48 49 .leaf (.node 51 53 .leaf (.node 83 88 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf))))))) (.node 39 41 .leaf (.node 1 3 .leaf (.node 61 62 .leaf (.node 66 68 .leaf (.node 132 134 .leaf (.node 129 131 (.node 4 5 .leaf (.node 5 7 .leaf .leaf)) (.node 131 133 .leaf (.node 86 91 .leaf (.node 83 88 (.node 4 6 .leaf .leaf) .leaf))))))))))))))))))))
private theorem c106 : Closed deck s106 :=
  close_tree t106 (by decide +kernel)

private def s107 : State := deny s105 21 24

private def s108 : State := pick deck (pick deck s107 17) 18
private def t108 : Tree := .leaf
private theorem c108 : Closed deck s108 :=
  close_tree t108 (by decide +kernel)

private def s109 : State := deny s107 17 18

private def s110 : State := pick deck (pick deck s109 30) 31
private def t110 : Tree := .leaf
private theorem c110 : Closed deck s110 :=
  close_tree t110 (by decide +kernel)

private def s111 : State := deny s109 30 31

private def s112 : State := pick deck (pick deck s111 36) 37
private def t112 : Tree := (.node 87 88 (.node 21 23 .leaf .leaf) (.node 31 32 .leaf (.node 81 82 .leaf (.node 95 98 (.node 56 58 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 84 86 (.node 49 52 .leaf .leaf) (.node 83 88 .leaf (.node 80 81 .leaf .leaf)))))) (.node 56 58 .leaf (.node 59 60 .leaf (.node 57 58 .leaf (.node 132 134 .leaf (.node 129 131 (.node 11 12 .leaf (.node 14 15 .leaf .leaf)) (.node 1 3 .leaf (.node 4 5 .leaf (.node 11 12 .leaf (.node 84 86 .leaf (.node 88 89 .leaf .leaf))))))))))))))
private theorem c112 : Closed deck s112 :=
  close_tree t112 (by decide +kernel)

private def s113 : State := deny s111 36 37

private def s114 : State := pick deck (pick deck s113 39) 40
private def t114 : Tree := (.node 49 52 .leaf (.node 91 95 (.node 36 42 (.node 117 118 (.node 14 15 .leaf .leaf) (.node 31 34 .leaf (.node 61 62 .leaf (.node 98 100 (.node 55 56 .leaf (.node 66 69 .leaf (.node 67 69 .leaf .leaf))) .leaf)))) (.node 47 48 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 48 52 .leaf (.node 48 49 .leaf (.node 42 44 (.node 117 118 .leaf .leaf) (.node 31 36 .leaf (.node 66 69 .leaf (.node 67 69 .leaf (.node 54 59 .leaf (.node 98 100 (.node 19 23 .leaf (.node 18 19 .leaf (.node 13 14 .leaf (.node 17 19 (.node 11 12 .leaf (.node 112 114 (.node 51 52 (.node 7 9 .leaf .leaf) .leaf) (.node 79 83 .leaf (.node 86 88 .leaf .leaf)))) .leaf)))) .leaf)))))))))))) (.node 31 36 .leaf (.node 36 42 (.node 117 118 (.node 14 15 .leaf (.node 86 91 .leaf (.node 79 83 .leaf (.node 86 89 .leaf (.node 47 50 .leaf .leaf))))) (.node 75 79 (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 47 50 .leaf .leaf)))) (.node 132 134 .leaf (.node 59 60 .leaf (.node 57 58 .leaf (.node 56 58 .leaf .leaf)))))) (.node 48 52 .leaf (.node 55 56 .leaf (.node 75 79 (.node 48 49 .leaf (.node 51 53 .leaf (.node 42 44 (.node 117 118 .leaf .leaf) (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf))))))) (.node 132 134 .leaf (.node 1 3 .leaf (.node 129 131 (.node 4 5 .leaf (.node 11 12 .leaf (.node 14 15 .leaf .leaf))) (.node 86 91 (.node 47 48 .leaf .leaf) (.node 83 88 (.node 4 6 .leaf .leaf) (.node 89 91 .leaf (.node 95 98 (.node 61 62 .leaf (.node 56 58 .leaf (.node 48 49 .leaf (.node 50 53 .leaf .leaf)))) .leaf))))))))))))))
private theorem c114 : Closed deck s114 :=
  close_tree t114 (by decide +kernel)

private def s115 : State := deny s113 39 40

private def s116 : State := pick deck (pick deck s115 39) 41
private def t116 : Tree := (.node 43 46 .leaf (.node 47 48 .leaf .leaf))
private theorem c116 : Closed deck s116 :=
  close_tree t116 (by decide +kernel)

private def s117 : State := deny s115 39 41

private def s118 : State := pick deck (pick deck s117 49) 52
private def t118 : Tree := (.node 108 110 .leaf .leaf)
private theorem c118 : Closed deck s118 :=
  close_tree t118 (by decide +kernel)

private def s119 : State := deny s117 49 52

private def s120 : State := pick deck (pick deck s119 59) 60
private def t120 : Tree := .leaf
private theorem c120 : Closed deck s120 :=
  close_tree t120 (by decide +kernel)

private def s121 : State := deny s119 59 60

private def s122 : State := pick deck (pick deck s121 48) 52
private def t122 : Tree := (.node 56 58 (.node 81 82 .leaf .leaf) (.node 57 58 (.node 81 82 .leaf .leaf) (.node 87 88 .leaf .leaf)))
private theorem c122 : Closed deck s122 :=
  close_tree t122 (by decide +kernel)

private def s123 : State := deny s121 48 52

private def s124 : State := pick deck (pick deck s123 31) 32
private def t124 : Tree := (.node 95 98 (.node 56 58 .leaf (.node 91 93 (.node 55 56 .leaf (.node 13 14 .leaf (.node 13 15 .leaf .leaf))) .leaf)) (.node 75 79 (.node 48 49 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf))))) (.node 34 36 .leaf (.node 35 37 .leaf (.node 37 42 (.node 115 117 .leaf (.node 117 118 .leaf .leaf)) .leaf)))))
private theorem c124 : Closed deck s124 :=
  close_tree t124 (by decide +kernel)

private def s125 : State := deny s123 31 32

private def s126 : State := pick deck (pick deck s125 87) 88
private def t126 : Tree := (.node 21 23 .leaf (.node 95 98 (.node 56 58 (.node 78 82 .leaf .leaf) (.node 13 15 .leaf (.node 19 21 .leaf (.node 19 23 .leaf .leaf)))) (.node 47 50 .leaf .leaf)))
private theorem c126 : Closed deck s126 :=
  close_tree t126 (by decide +kernel)

private def s127 : State := deny s125 87 88

private def s128 : State := pick deck (pick deck s127 81) 82
private def t128 : Tree := (.node 13 15 .leaf .leaf)
private theorem c128 : Closed deck s128 :=
  close_tree t128 (by decide +kernel)

private def s129 : State := deny s127 81 82

private def s130 : State := pick deck (pick deck s129 47) 50
private def t130 : Tree := (.node 95 98 (.node 56 58 (.node 78 81 .leaf (.node 78 82 .leaf .leaf)) (.node 78 82 .leaf (.node 78 81 .leaf (.node 72 74 .leaf .leaf)))) (.node 78 82 .leaf (.node 78 81 .leaf (.node 72 74 .leaf .leaf))))
private theorem c130 : Closed deck s130 :=
  close_tree t130 (by decide +kernel)

private def s131 : State := deny s129 47 50

private def s132 : State := pick deck (pick deck s131 1) 3
private def t132 : Tree := .leaf
private theorem c132 : Closed deck s132 :=
  close_tree t132 (by decide +kernel)

private def s133 : State := deny s131 1 3

private def s134 : State := pick deck (pick deck s133 132) 134
private def t134 : Tree := .leaf
private theorem c134 : Closed deck s134 :=
  close_tree t134 (by decide +kernel)

private def s135 : State := deny s133 132 134

private def s136 : State := pick deck (pick deck s135 95) 98

private def s137 : State := pick deck (pick deck s136 13) 14
private def t137 : Tree := .leaf
private theorem c137 : Closed deck s137 :=
  close_tree t137 (by decide +kernel)

private def s138 : State := deny s136 13 14

private def s139 : State := pick deck (pick deck s138 50) 53
private def t139 : Tree := .leaf
private theorem c139 : Closed deck s139 :=
  close_tree t139 (by decide +kernel)

private def s140 : State := deny s138 50 53

private def s141 : State := pick deck (pick deck s140 48) 49
private def t141 : Tree := .leaf
private theorem c141 : Closed deck s141 :=
  close_tree t141 (by decide +kernel)

private def s142 : State := deny s140 48 49

private def s143 : State := pick deck (pick deck s142 56) 58
private def t143 : Tree := (.node 88 90 .leaf (.node 87 90 .leaf .leaf))
private theorem c143 : Closed deck s143 :=
  close_tree t143 (by decide +kernel)

private def s144 : State := deny s142 56 58

private def s145 : State := pick deck (pick deck s144 11) 12
private def t145 : Tree := .leaf
private theorem c145 : Closed deck s145 :=
  close_tree t145 (by decide +kernel)

private def s146 : State := deny s144 11 12
private def t146 : Tree := (.node 13 15 (.node 88 93 (.node 4 6 (.node 7 11 .leaf (.node 1 7 .leaf .leaf)) (.node 110 112 (.node 42 47 (.node 84 86 .leaf (.node 78 82 .leaf (.node 80 81 .leaf .leaf))) .leaf) (.node 126 131 (.node 63 64 .leaf (.node 66 69 .leaf .leaf)) .leaf))) (.node 86 87 .leaf (.node 110 112 (.node 80 81 .leaf (.node 42 47 (.node 126 131 .leaf .leaf) .leaf)) (.node 126 131 (.node 24 30 .leaf (.node 20 23 .leaf (.node 9 11 .leaf (.node 5 7 .leaf (.node 6 7 .leaf .leaf))))) (.node 38 39 .leaf (.node 100 105 (.node 18 24 .leaf .leaf) .leaf)))))) (.node 16 18 (.node 13 19 (.node 38 39 .leaf (.node 24 30 .leaf (.node 129 130 .leaf (.node 126 131 .leaf (.node 125 131 .leaf .leaf))))) (.node 21 23 .leaf (.node 7 9 (.node 126 131 (.node 84 86 .leaf (.node 83 88 .leaf .leaf)) (.node 55 56 .leaf (.node 112 114 .leaf (.node 109 111 (.node 38 44 .leaf (.node 19 24 .leaf (.node 19 23 .leaf .leaf))) (.node 113 118 .leaf .leaf))))) (.node 38 39 .leaf (.node 55 56 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 112 114 .leaf (.node 88 90 .leaf (.node 86 91 .leaf (.node 83 88 (.node 4 6 .leaf (.node 109 114 .leaf .leaf)) (.node 78 82 .leaf .leaf)))))))))))) (.node 7 9 (.node 91 93 (.node 55 56 .leaf (.node 61 62 .leaf (.node 84 86 .leaf (.node 79 83 .leaf .leaf)))) (.node 126 131 (.node 55 58 .leaf (.node 63 64 .leaf (.node 66 69 .leaf .leaf))) (.node 55 56 .leaf (.node 112 114 (.node 63 64 .leaf .leaf) (.node 109 111 (.node 38 44 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 125 131 (.node 58 59 .leaf .leaf) .leaf)))) (.node 113 118 .leaf .leaf)))))) (.node 88 90 (.node 0 2 .leaf .leaf) (.node 91 93 (.node 55 56 .leaf (.node 9 11 (.node 61 62 .leaf (.node 84 86 .leaf (.node 78 82 .leaf .leaf))) (.node 61 62 .leaf (.node 2 3 (.node 9 15 (.node 66 69 .leaf (.node 67 69 .leaf .leaf)) .leaf) (.node 66 69 .leaf (.node 67 69 .leaf .leaf)))))) (.node 38 39 .leaf (.node 55 56 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 129 131 (.node 5 7 .leaf (.node 66 69 .leaf (.node 58 59 .leaf .leaf))) (.node 44 47 (.node 55 58 (.node 80 81 .leaf .leaf) (.node 32 38 (.node 24 30 .leaf (.node 19 21 .leaf .leaf)) (.node 37 42 .leaf (.node 39 42 .leaf (.node 34 40 (.node 83 85 (.node 4 6 .leaf (.node 9 15 (.node 126 131 (.node 66 69 .leaf .leaf) (.node 112 114 .leaf (.node 109 111 (.node 19 23 .leaf .leaf) .leaf))) .leaf)) (.node 84 86 .leaf (.node 80 81 .leaf (.node 83 86 .leaf .leaf)))) (.node 66 69 .leaf (.node 63 67 .leaf (.node 58 59 .leaf .leaf)))))))) (.node 66 69 .leaf (.node 63 67 .leaf (.node 54 59 .leaf (.node 58 59 .leaf .leaf)))))))))))))))
private theorem c146 : Closed deck s146 :=
  close_tree t146 (by decide +kernel)
private theorem c144 : Closed deck s144 :=
  branch 11 12 (by decide) c145 c146
private theorem c142 : Closed deck s142 :=
  branch 56 58 (by decide) c143 c144
private theorem c140 : Closed deck s140 :=
  branch 48 49 (by decide) c141 c142
private theorem c138 : Closed deck s138 :=
  branch 50 53 (by decide) c139 c140
private theorem c136 : Closed deck s136 :=
  branch 13 14 (by decide) c137 c138

private def s147 : State := deny s135 95 98
private def t147 : Tree := (.node 88 89 .leaf (.node 4 5 .leaf (.node 84 86 (.node 67 69 .leaf (.node 10 12 .leaf (.node 13 15 .leaf (.node 38 39 .leaf (.node 48 49 .leaf (.node 51 53 .leaf (.node 44 47 (.node 56 57 .leaf (.node 16 18 (.node 88 90 .leaf (.node 13 19 .leaf (.node 21 23 .leaf (.node 7 9 .leaf .leaf)))) (.node 7 9 .leaf .leaf))) .leaf))))))) (.node 83 88 (.node 4 6 .leaf (.node 48 49 .leaf (.node 61 62 .leaf (.node 51 53 .leaf (.node 56 57 .leaf (.node 63 65 .leaf (.node 10 12 .leaf (.node 66 69 .leaf (.node 63 67 .leaf .leaf))))))))) (.node 78 82 .leaf (.node 83 89 (.node 48 49 .leaf (.node 61 62 .leaf (.node 96 97 .leaf (.node 97 98 .leaf (.node 94 96 .leaf (.node 92 94 (.node 13 15 (.node 63 67 .leaf .leaf) (.node 67 69 .leaf (.node 38 44 .leaf (.node 44 47 (.node 7 9 .leaf .leaf) (.node 54 59 .leaf .leaf))))) (.node 51 53 .leaf (.node 56 57 .leaf (.node 38 39 .leaf (.node 63 65 .leaf (.node 66 69 .leaf (.node 63 67 .leaf .leaf)))))))))))) (.node 80 81 .leaf (.node 129 131 (.node 11 12 .leaf (.node 14 15 .leaf .leaf)) (.node 11 12 .leaf (.node 10 12 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 13 15 .leaf (.node 18 20 .leaf (.node 61 62 .leaf (.node 66 68 .leaf (.node 55 56 .leaf (.node 56 58 .leaf (.node 57 58 .leaf (.node 55 58 .leaf (.node 56 57 .leaf (.node 55 57 (.node 51 53 .leaf (.node 50 53 .leaf (.node 48 49 .leaf (.node 47 49 (.node 63 64 (.node 88 90 .leaf .leaf) (.node 115 117 .leaf (.node 117 118 .leaf (.node 109 111 .leaf .leaf)))) .leaf)))) (.node 16 18 (.node 13 19 .leaf (.node 21 23 .leaf (.node 7 9 .leaf .leaf))) (.node 7 9 .leaf .leaf))))))))))))))))))))))))
private theorem c147 : Closed deck s147 :=
  close_tree t147 (by decide +kernel)
private theorem c135 : Closed deck s135 :=
  branch 95 98 (by decide) c136 c147
private theorem c133 : Closed deck s133 :=
  branch 132 134 (by decide) c134 c135
private theorem c131 : Closed deck s131 :=
  branch 1 3 (by decide) c132 c133
private theorem c129 : Closed deck s129 :=
  branch 47 50 (by decide) c130 c131
private theorem c127 : Closed deck s127 :=
  branch 81 82 (by decide) c128 c129
private theorem c125 : Closed deck s125 :=
  branch 87 88 (by decide) c126 c127
private theorem c123 : Closed deck s123 :=
  branch 31 32 (by decide) c124 c125
private theorem c121 : Closed deck s121 :=
  branch 48 52 (by decide) c122 c123
private theorem c119 : Closed deck s119 :=
  branch 59 60 (by decide) c120 c121
private theorem c117 : Closed deck s117 :=
  branch 49 52 (by decide) c118 c119
private theorem c115 : Closed deck s115 :=
  branch 39 41 (by decide) c116 c117
private theorem c113 : Closed deck s113 :=
  branch 39 40 (by decide) c114 c115
private theorem c111 : Closed deck s111 :=
  branch 36 37 (by decide) c112 c113
private theorem c109 : Closed deck s109 :=
  branch 30 31 (by decide) c110 c111
private theorem c107 : Closed deck s107 :=
  branch 17 18 (by decide) c108 c109
private theorem c105 : Closed deck s105 :=
  branch 21 24 (by decide) c106 c107
private theorem c103 : Closed deck s103 :=
  branch 23 24 (by decide) c104 c105
private theorem c101 : Closed deck s101 :=
  branch 22 23 (by decide) c102 c103
private theorem c99 : Closed deck s99 :=
  branch 65 67 (by decide) c100 c101
private theorem c91 : Closed deck s91 :=
  branch 64 66 (by decide) c92 c99
private theorem c89 : Closed deck s89 :=
  branch 110 113 (by decide) c90 c91
private theorem c87 : Closed deck s87 :=
  branch 105 108 (by decide) c88 c89
private theorem c85 : Closed deck s85 :=
  branch 111 112 (by decide) c86 c87
private theorem c83 : Closed deck s83 :=
  branch 68 69 (by decide) c84 c85
private theorem c81 : Closed deck s81 :=
  branch 77 79 (by decide) c82 c83
private theorem c79 : Closed deck s79 :=
  branch 72 73 (by decide) c80 c81
private theorem c77 : Closed deck s77 :=
  branch 71 73 (by decide) c78 c79
private theorem c75 : Closed deck s75 :=
  branch 119 121 (by decide) c76 c77

private def s148 : State := deny s74 26 27

private def s149 : State := pick deck (pick deck s148 31) 32

private def s150 : State := pick deck (pick deck s149 119) 121
private def t150 : Tree := (.node 18 20 .leaf (.node 111 112 .leaf (.node 106 107 .leaf (.node 63 64 (.node 24 29 .leaf .leaf) (.node 68 69 .leaf (.node 24 29 (.node 112 114 .leaf .leaf) (.node 113 114 .leaf (.node 72 73 .leaf (.node 91 95 (.node 39 42 .leaf (.node 37 42 .leaf (.node 66 69 .leaf (.node 67 69 .leaf .leaf)))) (.node 105 107 .leaf (.node 107 108 .leaf (.node 39 42 .leaf (.node 35 37 .leaf (.node 37 42 .leaf (.node 112 114 (.node 67 69 .leaf (.node 55 58 .leaf (.node 56 58 .leaf .leaf))) (.node 110 111 .leaf (.node 104 105 .leaf (.node 75 79 (.node 51 53 .leaf .leaf) .leaf))))))))))))))))))
private theorem c150 : Closed deck s150 :=
  close_tree t150 (by decide +kernel)

private def s151 : State := deny s149 119 121

private def s152 : State := pick deck (pick deck s151 111) 112
private def t152 : Tree := (.node 63 64 .leaf (.node 122 124 .leaf .leaf))
private theorem c152 : Closed deck s152 :=
  close_tree t152 (by decide +kernel)

private def s153 : State := deny s151 111 112

private def s154 : State := pick deck (pick deck s153 110) 111
private def t154 : Tree := .leaf
private theorem c154 : Closed deck s154 :=
  close_tree t154 (by decide +kernel)

private def s155 : State := deny s153 110 111

private def s156 : State := pick deck (pick deck s155 113) 114
private def t156 : Tree := .leaf
private theorem c156 : Closed deck s156 :=
  close_tree t156 (by decide +kernel)

private def s157 : State := deny s155 113 114

private def s158 : State := pick deck (pick deck s157 49) 52
private def t158 : Tree := (.node 72 73 .leaf (.node 75 79 .leaf (.node 91 95 .leaf (.node 101 103 .leaf .leaf))))
private theorem c158 : Closed deck s158 :=
  close_tree t158 (by decide +kernel)

private def s159 : State := deny s157 49 52

private def s160 : State := pick deck (pick deck s159 48) 52
private def t160 : Tree := (.node 56 58 (.node 80 81 .leaf .leaf) (.node 57 58 .leaf (.node 95 98 (.node 64 66 .leaf (.node 101 102 .leaf (.node 100 102 .leaf (.node 110 112 .leaf .leaf)))) (.node 101 103 .leaf (.node 64 66 .leaf (.node 68 69 .leaf (.node 59 60 .leaf (.node 75 79 (.node 46 51 .leaf .leaf) (.node 72 73 .leaf .leaf)))))))))
private theorem c160 : Closed deck s160 :=
  close_tree t160 (by decide +kernel)

private def s161 : State := deny s159 48 52

private def s162 : State := pick deck (pick deck s161 72) 73
private def t162 : Tree := .leaf
private theorem c162 : Closed deck s162 :=
  close_tree t162 (by decide +kernel)

private def s163 : State := deny s161 72 73

private def s164 : State := pick deck (pick deck s163 95) 98
private def t164 : Tree := (.node 66 69 (.node 101 102 .leaf (.node 113 118 .leaf (.node 83 88 (.node 4 6 .leaf .leaf) (.node 39 42 .leaf (.node 36 37 .leaf (.node 63 64 .leaf (.node 61 62 .leaf (.node 55 56 .leaf .leaf)))))))) (.node 39 42 (.node 117 118 .leaf (.node 56 58 .leaf .leaf)) (.node 36 37 (.node 105 108 .leaf (.node 100 102 .leaf .leaf)) (.node 122 124 (.node 132 134 (.node 50 51 .leaf .leaf) (.node 129 130 (.node 63 64 .leaf (.node 58 59 (.node 80 81 .leaf .leaf) (.node 112 114 (.node 55 58 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 11 12 .leaf (.node 101 102 .leaf (.node 105 107 .leaf (.node 100 102 .leaf (.node 107 108 .leaf (.node 103 104 .leaf (.node 105 108 (.node 0 2 .leaf .leaf) .leaf)))))))))) (.node 104 105 .leaf (.node 75 79 (.node 5 7 .leaf .leaf) (.node 43 46 .leaf (.node 56 58 .leaf (.node 107 109 .leaf (.node 91 93 .leaf .leaf))))))))) (.node 112 114 (.node 63 64 .leaf (.node 50 53 .leaf (.node 67 69 (.node 56 58 .leaf .leaf) (.node 13 14 .leaf (.node 11 12 .leaf (.node 101 102 .leaf (.node 105 107 .leaf (.node 100 102 (.node 55 58 .leaf .leaf) (.node 107 108 .leaf (.node 103 104 .leaf (.node 105 108 .leaf (.node 7 9 .leaf .leaf)))))))))))) (.node 104 105 .leaf (.node 63 64 .leaf (.node 56 58 .leaf (.node 50 53 .leaf (.node 75 79 (.node 67 69 .leaf (.node 83 88 .leaf (.node 101 102 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 100 102 .leaf (.node 103 104 .leaf (.node 105 108 .leaf (.node 102 103 .leaf (.node 101 103 .leaf (.node 0 3 .leaf (.node 9 11 .leaf (.node 7 8 .leaf .leaf))))))))))))) (.node 63 67 (.node 83 88 .leaf .leaf) (.node 54 59 .leaf (.node 58 59 .leaf .leaf))))))))))) (.node 101 102 .leaf (.node 100 102 (.node 63 64 .leaf (.node 104 105 .leaf (.node 91 93 .leaf .leaf))) (.node 105 107 (.node 36 39 .leaf .leaf) (.node 107 108 .leaf (.node 103 104 .leaf (.node 105 108 (.node 75 79 (.node 48 49 .leaf (.node 67 69 .leaf .leaf)) (.node 48 49 .leaf (.node 50 53 .leaf (.node 56 58 .leaf .leaf)))) (.node 104 105 .leaf (.node 91 93 (.node 55 56 .leaf (.node 61 62 .leaf (.node 13 14 .leaf (.node 13 15 (.node 9 11 .leaf .leaf) (.node 47 48 .leaf (.node 67 69 .leaf .leaf)))))) (.node 75 79 (.node 48 49 .leaf (.node 67 69 .leaf .leaf)) (.node 48 49 .leaf (.node 50 53 .leaf (.node 56 58 .leaf .leaf))))))))))))))))
private theorem c164 : Closed deck s164 :=
  close_tree t164 (by decide +kernel)

private def s165 : State := deny s163 95 98

private def s166 : State := pick deck (pick deck s165 101) 103
private def t166 : Tree := (.node 36 37 .leaf (.node 66 69 (.node 113 118 .leaf .leaf) (.node 34 36 .leaf (.node 37 42 .leaf (.node 112 114 (.node 56 61 .leaf (.node 63 64 .leaf (.node 122 124 (.node 132 134 .leaf (.node 67 69 .leaf (.node 50 53 .leaf .leaf))) .leaf))) (.node 75 79 .leaf .leaf))))))
private theorem c166 : Closed deck s166 :=
  close_tree t166 (by decide +kernel)

private def s167 : State := deny s165 101 103

private def s168 : State := pick deck (pick deck s167 106) 107
private def t168 : Tree := (.node 110 113 (.node 86 91 .leaf .leaf) (.node 127 129 .leaf (.node 63 64 .leaf (.node 98 101 .leaf (.node 98 100 .leaf .leaf)))))
private theorem c168 : Closed deck s168 :=
  close_tree t168 (by decide +kernel)

private def s169 : State := deny s167 106 107

private def s170 : State := pick deck (pick deck s169 122) 124
private def t170 : Tree := (.node 28 29 .leaf (.node 132 134 .leaf (.node 129 130 (.node 14 15 (.node 107 109 .leaf (.node 83 86 .leaf .leaf)) (.node 66 68 .leaf (.node 63 64 .leaf (.node 58 59 (.node 80 81 .leaf .leaf) (.node 112 114 (.node 55 58 .leaf (.node 12 14 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 11 12 .leaf .leaf))))) (.node 104 105 .leaf (.node 35 37 .leaf (.node 39 42 .leaf (.node 37 42 (.node 100 102 .leaf (.node 47 50 .leaf .leaf)) (.node 75 79 (.node 51 53 .leaf (.node 54 59 .leaf .leaf)) .leaf)))))))))) (.node 112 114 (.node 63 64 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 56 58 .leaf (.node 43 46 .leaf (.node 29 35 .leaf (.node 107 109 .leaf (.node 28 34 .leaf (.node 54 58 (.node 86 91 .leaf .leaf) .leaf))))))))) (.node 104 105 .leaf (.node 35 37 .leaf (.node 39 42 (.node 47 50 .leaf .leaf) (.node 66 68 .leaf (.node 37 42 (.node 100 102 .leaf (.node 47 50 .leaf (.node 75 79 (.node 67 69 .leaf .leaf) .leaf))) (.node 75 79 (.node 51 53 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf))) (.node 63 64 .leaf (.node 63 67 (.node 83 88 .leaf .leaf) (.node 58 59 .leaf .leaf)))))))))))))
private theorem c170 : Closed deck s170 :=
  close_tree t170 (by decide +kernel)

private def s171 : State := deny s169 122 124
private def t171 : Tree := (.node 75 79 (.node 48 49 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 (.node 39 42 .leaf (.node 37 42 .leaf .leaf)) (.node 54 59 (.node 113 118 .leaf (.node 115 117 .leaf (.node 65 67 .leaf (.node 104 105 .leaf (.node 47 50 .leaf .leaf))))) (.node 51 53 .leaf (.node 39 42 (.node 117 118 (.node 14 15 .leaf .leaf) (.node 36 40 .leaf (.node 29 35 .leaf .leaf))) (.node 37 42 (.node 100 102 .leaf (.node 115 117 .leaf (.node 117 118 (.node 14 15 .leaf .leaf) (.node 36 40 .leaf (.node 29 35 .leaf .leaf))))) (.node 83 88 (.node 4 6 .leaf .leaf) (.node 65 67 .leaf (.node 36 37 .leaf (.node 39 41 .leaf (.node 35 37 .leaf (.node 36 40 .leaf (.node 29 35 .leaf (.node 1 3 .leaf (.node 86 91 .leaf .leaf))))))))))))))))) (.node 68 69 .leaf (.node 64 66 (.node 101 102 .leaf (.node 113 118 .leaf (.node 101 104 (.node 36 37 .leaf (.node 34 36 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 18 19 .leaf .leaf))))) (.node 115 117 .leaf (.node 69 72 (.node 5 8 .leaf (.node 6 8 .leaf .leaf)) (.node 56 61 .leaf (.node 36 37 .leaf (.node 39 42 (.node 117 118 .leaf .leaf) (.node 35 37 .leaf (.node 39 41 .leaf (.node 36 39 .leaf (.node 29 35 .leaf (.node 1 3 .leaf (.node 132 134 .leaf (.node 103 104 .leaf (.node 105 108 .leaf .leaf)))))))))))))))) (.node 65 67 .leaf (.node 55 56 .leaf (.node 36 40 (.node 39 42 .leaf (.node 37 42 .leaf .leaf)) (.node 35 37 .leaf (.node 39 42 (.node 117 118 (.node 14 15 .leaf (.node 86 91 .leaf .leaf)) (.node 29 35 .leaf (.node 47 50 .leaf .leaf))) (.node 39 41 .leaf (.node 36 37 .leaf (.node 29 35 (.node 105 108 .leaf .leaf) (.node 37 42 (.node 100 102 .leaf (.node 115 117 .leaf (.node 117 118 (.node 14 15 .leaf .leaf) (.node 47 50 .leaf .leaf)))) (.node 132 134 .leaf (.node 1 3 .leaf (.node 100 102 .leaf (.node 86 91 (.node 47 48 .leaf (.node 61 62 .leaf (.node 40 41 .leaf .leaf))) (.node 83 88 (.node 48 49 .leaf (.node 51 53 .leaf (.node 4 6 .leaf .leaf))) (.node 129 131 (.node 4 5 .leaf (.node 11 12 .leaf (.node 14 15 .leaf .leaf))) (.node 101 102 .leaf (.node 107 109 .leaf (.node 61 62 .leaf (.node 66 68 .leaf (.node 104 105 .leaf (.node 108 110 .leaf (.node 105 107 .leaf (.node 103 104 .leaf (.node 104 106 .leaf (.node 108 109 .leaf (.node 99 104 (.node 48 49 .leaf (.node 63 64 .leaf (.node 50 53 .leaf (.node 56 58 .leaf .leaf)))) .leaf)))))))))))))))))))))))))))))
private theorem c171 : Closed deck s171 :=
  close_tree t171 (by decide +kernel)
private theorem c169 : Closed deck s169 :=
  branch 122 124 (by decide) c170 c171
private theorem c167 : Closed deck s167 :=
  branch 106 107 (by decide) c168 c169
private theorem c165 : Closed deck s165 :=
  branch 101 103 (by decide) c166 c167
private theorem c163 : Closed deck s163 :=
  branch 95 98 (by decide) c164 c165
private theorem c161 : Closed deck s161 :=
  branch 72 73 (by decide) c162 c163
private theorem c159 : Closed deck s159 :=
  branch 48 52 (by decide) c160 c161
private theorem c157 : Closed deck s157 :=
  branch 49 52 (by decide) c158 c159
private theorem c155 : Closed deck s155 :=
  branch 113 114 (by decide) c156 c157
private theorem c153 : Closed deck s153 :=
  branch 110 111 (by decide) c154 c155
private theorem c151 : Closed deck s151 :=
  branch 111 112 (by decide) c152 c153
private theorem c149 : Closed deck s149 :=
  branch 119 121 (by decide) c150 c151

private def s172 : State := deny s148 31 32

private def s173 : State := pick deck (pick deck s172 36) 37

private def s174 : State := pick deck (pick deck s173 77) 79
private def t174 : Tree := (.node 49 51 .leaf (.node 49 52 .leaf (.node 72 74 (.node 4 6 .leaf .leaf) (.node 110 113 .leaf .leaf))))
private theorem c174 : Closed deck s174 :=
  close_tree t174 (by decide +kernel)

private def s175 : State := deny s173 77 79

private def s176 : State := pick deck (pick deck s175 106) 107
private def t176 : Tree := (.node 80 81 .leaf (.node 63 64 (.node 110 113 .leaf .leaf) (.node 113 118 .leaf (.node 30 31 .leaf (.node 48 50 .leaf .leaf)))))
private theorem c176 : Closed deck s176 :=
  close_tree t176 (by decide +kernel)

private def s177 : State := deny s175 106 107

private def s178 : State := pick deck (pick deck s177 80) 81
private def t178 : Tree := (.node 22 25 (.node 65 67 .leaf .leaf) (.node 65 67 .leaf (.node 40 42 .leaf (.node 59 60 .leaf .leaf))))
private theorem c178 : Closed deck s178 :=
  close_tree t178 (by decide +kernel)

private def s179 : State := deny s177 80 81

private def s180 : State := pick deck (pick deck s179 56) 58
private def t180 : Tree := (.node 87 88 (.node 40 42 .leaf .leaf) (.node 105 108 (.node 68 69 .leaf (.node 30 31 .leaf (.node 49 52 .leaf (.node 46 52 (.node 101 103 .leaf (.node 98 100 (.node 22 24 .leaf .leaf) .leaf)) .leaf)))) (.node 100 102 .leaf (.node 68 69 .leaf (.node 49 52 .leaf (.node 81 82 .leaf (.node 78 81 .leaf (.node 88 90 .leaf (.node 87 90 .leaf .leaf)))))))))
private theorem c180 : Closed deck s180 :=
  close_tree t180 (by decide +kernel)

private def s181 : State := deny s179 56 58

private def s182 : State := pick deck (pick deck s181 57) 58
private def t182 : Tree := (.node 87 88 .leaf (.node 52 54 .leaf (.node 105 108 .leaf (.node 100 102 .leaf .leaf))))
private theorem c182 : Closed deck s182 :=
  close_tree t182 (by decide +kernel)

private def s183 : State := deny s181 57 58

private def s184 : State := pick deck (pick deck s183 59) 60
private def t184 : Tree := .leaf
private theorem c184 : Closed deck s184 :=
  close_tree t184 (by decide +kernel)

private def s185 : State := deny s183 59 60

private def s186 : State := pick deck (pick deck s185 105) 108
private def t186 : Tree := (.node 30 31 .leaf (.node 0 2 .leaf (.node 7 11 (.node 79 80 .leaf .leaf) (.node 65 67 .leaf (.node 40 41 .leaf (.node 43 46 .leaf (.node 47 48 .leaf .leaf)))))))
private theorem c186 : Closed deck s186 :=
  close_tree t186 (by decide +kernel)

private def s187 : State := deny s185 105 108

private def s188 : State := pick deck (pick deck s187 100) 102
private def t188 : Tree := (.node 63 64 (.node 40 42 .leaf .leaf) (.node 40 42 (.node 95 98 .leaf (.node 96 97 .leaf .leaf)) (.node 110 113 .leaf (.node 110 112 .leaf .leaf))))
private theorem c188 : Closed deck s188 :=
  close_tree t188 (by decide +kernel)

private def s189 : State := deny s187 100 102

private def s190 : State := pick deck (pick deck s189 65) 67
private def t190 : Tree := (.node 50 53 .leaf (.node 48 49 .leaf (.node 59 62 (.node 88 89 .leaf .leaf) .leaf)))
private theorem c190 : Closed deck s190 :=
  close_tree t190 (by decide +kernel)

private def s191 : State := deny s189 65 67

private def s192 : State := pick deck (pick deck s191 1) 3
private def t192 : Tree := .leaf
private theorem c192 : Closed deck s192 :=
  close_tree t192 (by decide +kernel)

private def s193 : State := deny s191 1 3

private def s194 : State := pick deck (pick deck s193 132) 134
private def t194 : Tree := .leaf
private theorem c194 : Closed deck s194 :=
  close_tree t194 (by decide +kernel)

private def s195 : State := deny s193 132 134

private def s196 : State := pick deck (pick deck s195 129) 131
private def t196 : Tree := (.node 11 12 .leaf (.node 14 15 .leaf (.node 5 7 .leaf (.node 63 64 .leaf (.node 18 20 .leaf (.node 65 66 .leaf (.node 17 18 .leaf (.node 12 14 .leaf (.node 113 118 (.node 86 87 .leaf (.node 86 89 .leaf (.node 55 58 .leaf .leaf))) (.node 55 58 (.node 81 82 .leaf .leaf) (.node 87 88 .leaf (.node 101 103 .leaf (.node 104 106 .leaf (.node 110 112 .leaf (.node 81 82 .leaf (.node 84 86 .leaf (.node 83 88 .leaf .leaf)))))))))))))))))
private theorem c196 : Closed deck s196 :=
  close_tree t196 (by decide +kernel)

private def s197 : State := deny s195 129 131
private def t197 : Tree := (.node 30 31 .leaf (.node 87 88 .leaf (.node 4 5 .leaf (.node 113 118 (.node 86 87 .leaf (.node 86 89 .leaf (.node 81 82 .leaf (.node 50 53 .leaf (.node 51 53 .leaf (.node 104 106 .leaf (.node 101 103 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 16 18 .leaf .leaf))))))))))) (.node 101 103 .leaf (.node 104 106 (.node 94 96 .leaf (.node 88 90 (.node 0 2 .leaf .leaf) (.node 88 89 .leaf (.node 11 12 .leaf (.node 13 15 (.node 63 64 .leaf .leaf) (.node 19 21 .leaf (.node 22 24 .leaf (.node 63 64 .leaf (.node 61 62 .leaf (.node 66 70 .leaf .leaf)))))))))) (.node 110 112 (.node 50 53 .leaf (.node 40 41 .leaf (.node 43 46 (.node 81 82 .leaf .leaf) (.node 11 12 .leaf (.node 84 86 .leaf (.node 81 82 .leaf .leaf)))))) (.node 81 82 .leaf (.node 84 86 (.node 54 59 (.node 98 101 .leaf .leaf) (.node 40 42 (.node 10 12 .leaf (.node 67 69 .leaf (.node 13 15 .leaf (.node 47 49 .leaf (.node 51 53 .leaf (.node 46 51 .leaf (.node 19 21 .leaf (.node 44 47 (.node 88 90 .leaf (.node 91 93 .leaf (.node 94 96 .leaf .leaf))) .leaf)))))))) (.node 10 12 .leaf (.node 13 15 .leaf (.node 67 69 .leaf (.node 19 21 .leaf (.node 47 49 .leaf (.node 51 53 .leaf (.node 48 49 .leaf (.node 54 58 (.node 72 74 .leaf (.node 70 72 .leaf .leaf)) .leaf)))))))))) (.node 83 88 (.node 4 6 (.node 10 12 .leaf (.node 7 13 .leaf .leaf)) (.node 129 130 .leaf (.node 126 128 (.node 28 29 .leaf (.node 22 24 .leaf (.node 22 25 .leaf .leaf))) .leaf))) (.node 28 29 .leaf (.node 11 12 .leaf (.node 18 20 .leaf (.node 10 12 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 17 18 .leaf (.node 13 15 (.node 68 69 .leaf (.node 64 66 (.node 88 89 .leaf (.node 88 93 (.node 4 6 .leaf (.node 98 100 .leaf .leaf)) (.node 103 109 (.node 43 46 .leaf (.node 40 41 .leaf .leaf)) .leaf))) (.node 98 100 (.node 22 24 (.node 86 91 (.node 40 42 .leaf (.node 47 48 .leaf .leaf)) .leaf) (.node 22 25 .leaf .leaf)) (.node 88 89 .leaf (.node 126 128 (.node 22 24 .leaf (.node 22 25 .leaf .leaf)) .leaf))))) (.node 19 21 (.node 129 130 .leaf .leaf) (.node 22 24 (.node 86 91 (.node 67 69 .leaf .leaf) (.node 68 69 .leaf (.node 64 66 .leaf .leaf))) (.node 7 9 (.node 79 80 .leaf (.node 64 66 .leaf (.node 68 69 .leaf .leaf))) (.node 22 25 (.node 16 18 .leaf .leaf) (.node 22 23 .leaf (.node 23 24 .leaf (.node 23 25 .leaf (.node 16 18 .leaf .leaf))))))))))))))))))))))))))
private theorem c197 : Closed deck s197 :=
  close_tree t197 (by decide +kernel)
private theorem c195 : Closed deck s195 :=
  branch 129 131 (by decide) c196 c197
private theorem c193 : Closed deck s193 :=
  branch 132 134 (by decide) c194 c195
private theorem c191 : Closed deck s191 :=
  branch 1 3 (by decide) c192 c193
private theorem c189 : Closed deck s189 :=
  branch 65 67 (by decide) c190 c191
private theorem c187 : Closed deck s187 :=
  branch 100 102 (by decide) c188 c189
private theorem c185 : Closed deck s185 :=
  branch 105 108 (by decide) c186 c187
private theorem c183 : Closed deck s183 :=
  branch 59 60 (by decide) c184 c185
private theorem c181 : Closed deck s181 :=
  branch 57 58 (by decide) c182 c183
private theorem c179 : Closed deck s179 :=
  branch 56 58 (by decide) c180 c181
private theorem c177 : Closed deck s177 :=
  branch 80 81 (by decide) c178 c179
private theorem c175 : Closed deck s175 :=
  branch 106 107 (by decide) c176 c177
private theorem c173 : Closed deck s173 :=
  branch 77 79 (by decide) c174 c175

private def s198 : State := deny s172 36 37

private def s199 : State := pick deck (pick deck s198 39) 41
private def t199 : Tree := (.node 110 111 .leaf (.node 77 79 .leaf (.node 56 58 .leaf (.node 57 58 .leaf (.node 59 60 .leaf (.node 80 81 .leaf (.node 65 67 .leaf (.node 43 46 .leaf (.node 43 45 .leaf (.node 47 48 .leaf .leaf))))))))))
private theorem c199 : Closed deck s199 :=
  close_tree t199 (by decide +kernel)

private def s200 : State := deny s198 39 41

private def s201 : State := pick deck (pick deck s200 39) 40

private def s202 : State := pick deck (pick deck s201 100) 102
private def t202 : Tree := (.node 119 121 (.node 18 20 .leaf (.node 104 106 .leaf (.node 91 95 .leaf .leaf))) (.node 104 106 (.node 48 52 .leaf (.node 110 111 .leaf (.node 63 64 .leaf (.node 19 21 .leaf (.node 110 113 .leaf (.node 111 112 .leaf (.node 127 129 .leaf (.node 132 133 .leaf (.node 9 11 .leaf .leaf))))))))) (.node 91 95 (.node 57 61 .leaf (.node 67 69 .leaf (.node 122 124 (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 (.node 14 15 .leaf .leaf) .leaf))) (.node 47 48 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 55 56 .leaf .leaf))))))) (.node 122 124 (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 (.node 14 15 .leaf (.node 63 64 .leaf (.node 47 50 .leaf .leaf))) (.node 63 64 .leaf (.node 47 50 .leaf .leaf))))) (.node 63 64 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 47 50 .leaf .leaf))))))))
private theorem c202 : Closed deck s202 :=
  close_tree t202 (by decide +kernel)

private def s203 : State := deny s201 100 102

private def s204 : State := pick deck (pick deck s203 119) 121
private def t204 : Tree := (.node 18 20 (.node 106 109 .leaf .leaf) (.node 36 42 (.node 63 64 .leaf (.node 68 69 .leaf .leaf)) (.node 63 64 .leaf (.node 68 69 .leaf (.node 113 114 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 112 114 (.node 101 103 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 56 58 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 88 93 .leaf .leaf))))))) (.node 75 79 (.node 51 53 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf))) (.node 101 103 .leaf (.node 106 107 .leaf (.node 91 95 .leaf (.node 106 109 .leaf .leaf)))))))))))))
private theorem c204 : Closed deck s204 :=
  close_tree t204 (by decide +kernel)

private def s205 : State := deny s203 119 121

private def s206 : State := pick deck (pick deck s205 68) 69
private def t206 : Tree := .leaf
private theorem c206 : Closed deck s206 :=
  close_tree t206 (by decide +kernel)

private def s207 : State := deny s205 68 69

private def s208 : State := pick deck (pick deck s207 49) 52
private def t208 : Tree := (.node 101 103 .leaf (.node 64 66 .leaf (.node 105 107 .leaf (.node 105 108 .leaf .leaf))))
private theorem c208 : Closed deck s208 :=
  close_tree t208 (by decide +kernel)

private def s209 : State := deny s207 49 52

private def s210 : State := pick deck (pick deck s209 101) 103
private def t210 : Tree := (.node 48 52 (.node 64 66 .leaf .leaf) (.node 66 69 (.node 113 114 .leaf (.node 113 118 .leaf .leaf)) (.node 30 31 .leaf (.node 122 124 (.node 132 134 .leaf (.node 132 133 .leaf (.node 63 64 .leaf (.node 63 67 (.node 79 83 .leaf (.node 129 133 .leaf .leaf)) (.node 126 130 (.node 57 58 .leaf (.node 113 114 .leaf (.node 111 112 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 108 110 (.node 86 91 .leaf .leaf) (.node 56 58 .leaf (.node 50 53 .leaf .leaf)))))))) (.node 75 79 .leaf (.node 58 59 .leaf .leaf))))))) (.node 75 79 (.node 67 69 .leaf (.node 63 65 .leaf .leaf)) (.node 22 24 (.node 111 112 .leaf (.node 110 113 .leaf (.node 110 112 (.node 86 91 .leaf .leaf) .leaf))) .leaf))))))
private theorem c210 : Closed deck s210 :=
  close_tree t210 (by decide +kernel)

private def s211 : State := deny s209 101 103

private def s212 : State := pick deck (pick deck s211 104) 106
private def t212 : Tree := (.node 48 52 .leaf (.node 66 69 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 110 111 .leaf (.node 30 31 .leaf (.node 19 21 .leaf (.node 111 112 .leaf (.node 110 113 .leaf (.node 113 114 .leaf (.node 13 15 .leaf (.node 127 129 .leaf (.node 132 133 .leaf (.node 132 134 .leaf .leaf))))))))))))))
private theorem c212 : Closed deck s212 :=
  close_tree t212 (by decide +kernel)

private def s213 : State := deny s211 104 106

private def s214 : State := pick deck (pick deck s213 122) 124

private def s215 : State := pick deck (pick deck s214 36) 42
private def t215 : Tree := (.node 132 134 .leaf (.node 129 130 (.node 14 15 .leaf (.node 66 68 .leaf (.node 63 64 .leaf (.node 58 59 .leaf (.node 47 50 .leaf .leaf))))) (.node 47 50 .leaf (.node 28 29 .leaf (.node 75 79 (.node 67 69 .leaf .leaf) .leaf)))))
private theorem c215 : Closed deck s215 :=
  close_tree t215 (by decide +kernel)

private def s216 : State := deny s214 36 42

private def s217 : State := pick deck (pick deck s216 28) 29
private def t217 : Tree := .leaf
private theorem c217 : Closed deck s217 :=
  close_tree t217 (by decide +kernel)

private def s218 : State := deny s216 28 29

private def s219 : State := pick deck (pick deck s218 132) 133
private def t219 : Tree := (.node 111 112 .leaf (.node 18 20 .leaf (.node 12 14 .leaf .leaf)))
private theorem c219 : Closed deck s219 :=
  close_tree t219 (by decide +kernel)

private def s220 : State := deny s218 132 133

private def s221 : State := pick deck (pick deck s220 132) 134
private def t221 : Tree := (.node 65 66 .leaf (.node 50 51 .leaf (.node 59 60 .leaf (.node 113 114 .leaf (.node 112 114 .leaf (.node 110 111 .leaf .leaf))))))
private theorem c221 : Closed deck s221 :=
  close_tree t221 (by decide +kernel)

private def s222 : State := deny s220 132 134

private def s223 : State := pick deck (pick deck s222 129) 130
private def t223 : Tree := (.node 14 15 (.node 79 83 .leaf .leaf) (.node 66 68 .leaf (.node 63 64 (.node 88 89 .leaf (.node 113 114 .leaf (.node 111 112 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 .leaf .leaf)))))) (.node 58 59 (.node 80 81 .leaf (.node 112 116 (.node 62 65 .leaf .leaf) .leaf)) (.node 113 114 .leaf (.node 111 112 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 (.node 112 114 (.node 55 58 .leaf (.node 0 2 .leaf (.node 88 93 (.node 98 100 .leaf .leaf) .leaf))) (.node 0 2 .leaf (.node 75 79 (.node 51 53 .leaf (.node 54 59 .leaf .leaf)) .leaf))) (.node 75 79 (.node 51 53 .leaf (.node 54 59 (.node 98 101 .leaf .leaf) (.node 42 44 .leaf (.node 83 88 .leaf (.node 86 91 (.node 110 111 .leaf (.node 112 114 (.node 51 52 (.node 5 7 .leaf .leaf) .leaf) (.node 5 7 .leaf .leaf))) (.node 5 7 .leaf .leaf)))))) (.node 112 114 (.node 55 58 .leaf (.node 107 109 .leaf (.node 110 116 (.node 86 91 .leaf .leaf) (.node 91 95 (.node 51 52 (.node 30 36 (.node 12 14 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 11 12 .leaf .leaf)))) .leaf) .leaf) .leaf)))) (.node 110 111 .leaf (.node 91 95 (.node 42 44 .leaf (.node 54 59 .leaf (.node 30 36 (.node 47 49 .leaf (.node 51 52 (.node 18 20 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 18 19 .leaf .leaf))))) .leaf)) .leaf))) (.node 107 109 .leaf (.node 86 91 .leaf (.node 83 88 .leaf (.node 22 24 (.node 18 20 .leaf (.node 30 36 (.node 57 58 .leaf (.node 86 88 .leaf .leaf)) (.node 42 44 .leaf .leaf))) .leaf)))))))))))))))))
private theorem c223 : Closed deck s223 :=
  close_tree t223 (by decide +kernel)

private def s224 : State := deny s222 129 130
private def t224 : Tree := (.node 113 114 .leaf (.node 111 112 .leaf (.node 105 107 (.node 54 57 .leaf (.node 56 58 .leaf .leaf)) (.node 108 110 (.node 0 2 .leaf (.node 86 91 .leaf (.node 107 112 .leaf (.node 112 114 (.node 50 53 .leaf .leaf) .leaf)))) (.node 66 68 .leaf (.node 112 114 (.node 63 64 .leaf (.node 67 69 (.node 50 53 .leaf (.node 51 53 .leaf (.node 56 58 .leaf .leaf))) (.node 55 58 .leaf (.node 56 58 .leaf (.node 107 109 .leaf (.node 108 109 .leaf (.node 110 116 (.node 86 91 (.node 51 52 (.node 88 93 .leaf (.node 94 96 .leaf .leaf)) .leaf) (.node 50 53 .leaf (.node 54 58 (.node 88 93 .leaf (.node 94 96 .leaf .leaf)) .leaf))) (.node 98 103 (.node 107 108 .leaf (.node 105 108 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 28 34 (.node 91 93 (.node 51 52 (.node 105 109 (.node 9 11 .leaf (.node 9 15 (.node 81 86 .leaf (.node 79 83 .leaf .leaf)) .leaf)) .leaf) .leaf) (.node 48 50 .leaf (.node 52 54 (.node 86 88 .leaf .leaf) .leaf))) (.node 91 93 .leaf .leaf)))))) (.node 116 119 (.node 107 108 .leaf (.node 30 36 (.node 79 83 .leaf (.node 86 91 .leaf .leaf)) .leaf)) (.node 104 110 (.node 86 91 .leaf .leaf) .leaf)))))))))) (.node 110 111 .leaf (.node 75 79 (.node 51 53 .leaf (.node 67 69 (.node 42 44 .leaf (.node 83 88 .leaf (.node 86 88 .leaf .leaf))) (.node 54 59 (.node 98 101 .leaf .leaf) (.node 42 44 .leaf (.node 83 88 .leaf (.node 86 91 (.node 105 108 .leaf (.node 107 109 .leaf (.node 47 49 .leaf (.node 51 52 (.node 88 93 .leaf .leaf) .leaf)))) (.node 81 83 .leaf (.node 86 89 .leaf (.node 88 93 .leaf .leaf))))))))) (.node 91 95 (.node 67 69 .leaf (.node 42 44 .leaf (.node 54 59 .leaf (.node 105 108 .leaf (.node 47 49 .leaf (.node 51 52 (.node 32 36 (.node 103 109 (.node 111 116 (.node 11 12 .leaf (.node 127 129 .leaf (.node 18 19 .leaf (.node 12 14 .leaf (.node 17 19 .leaf .leaf))))) .leaf) .leaf) .leaf) .leaf)))))) (.node 94 96 .leaf (.node 63 64 .leaf (.node 63 67 (.node 83 88 .leaf (.node 59 60 .leaf (.node 127 129 .leaf (.node 129 133 (.node 105 108 .leaf (.node 107 108 .leaf (.node 101 104 .leaf (.node 111 116 (.node 12 14 .leaf (.node 11 12 .leaf (.node 5 7 .leaf .leaf))) .leaf)))) (.node 56 58 .leaf (.node 50 53 .leaf (.node 54 57 .leaf (.node 51 53 .leaf .leaf)))))))) (.node 58 59 (.node 80 81 .leaf .leaf) (.node 86 91 .leaf (.node 83 88 .leaf (.node 22 24 (.node 88 93 .leaf .leaf) .leaf))))))))))))))))
private theorem c224 : Closed deck s224 :=
  close_tree t224 (by decide +kernel)
private theorem c222 : Closed deck s222 :=
  branch 129 130 (by decide) c223 c224
private theorem c220 : Closed deck s220 :=
  branch 132 134 (by decide) c221 c222
private theorem c218 : Closed deck s218 :=
  branch 132 133 (by decide) c219 c220
private theorem c216 : Closed deck s216 :=
  branch 28 29 (by decide) c217 c218
private theorem c214 : Closed deck s214 :=
  branch 36 42 (by decide) c215 c216

private def s225 : State := deny s213 122 124

private def s226 : State := pick deck (pick deck s225 66) 69
private def t226 : Tree := (.node 113 114 .leaf (.node 110 113 (.node 63 64 .leaf .leaf) (.node 83 88 (.node 4 6 .leaf (.node 36 42 .leaf (.node 48 49 .leaf (.node 46 51 .leaf .leaf)))) (.node 132 133 .leaf (.node 63 64 (.node 88 89 .leaf (.node 105 108 .leaf (.node 105 107 .leaf (.node 36 42 .leaf (.node 48 52 .leaf .leaf))))) (.node 61 62 .leaf (.node 55 56 .leaf (.node 105 108 .leaf (.node 105 107 .leaf (.node 36 42 .leaf (.node 48 52 .leaf (.node 109 111 (.node 22 24 (.node 30 31 .leaf (.node 11 12 .leaf (.node 98 103 (.node 50 53 .leaf (.node 56 58 .leaf .leaf)) .leaf))) .leaf) (.node 113 118 .leaf .leaf)))))))))))))
private theorem c226 : Closed deck s226 :=
  close_tree t226 (by decide +kernel)

private def s227 : State := deny s225 66 69

private def s228 : State := pick deck (pick deck s227 65) 67
private def t228 : Tree := (.node 79 83 .leaf .leaf)
private theorem c228 : Closed deck s228 :=
  close_tree t228 (by decide +kernel)

private def s229 : State := deny s227 65 67

private def s230 : State := pick deck (pick deck s229 36) 42
private def t230 : Tree := (.node 117 118 (.node 14 15 .leaf (.node 86 91 .leaf (.node 47 50 .leaf .leaf))) (.node 75 79 (.node 83 88 .leaf (.node 86 91 (.node 61 62 .leaf (.node 67 69 .leaf .leaf)) (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 47 50 .leaf .leaf)))))) (.node 132 134 .leaf (.node 86 91 (.node 67 69 .leaf .leaf) (.node 83 88 (.node 4 6 .leaf .leaf) (.node 129 131 (.node 4 5 .leaf (.node 11 12 .leaf (.node 14 15 .leaf .leaf))) (.node 30 31 .leaf (.node 118 119 .leaf (.node 59 60 .leaf (.node 57 58 .leaf (.node 56 58 .leaf .leaf)))))))))))
private theorem c230 : Closed deck s230 :=
  close_tree t230 (by decide +kernel)

private def s231 : State := deny s229 36 42

private def s232 : State := pick deck (pick deck s231 48) 52
private def t232 : Tree := (.node 132 133 .leaf (.node 110 112 (.node 56 58 .leaf (.node 86 91 .leaf .leaf)) (.node 108 109 .leaf (.node 75 79 (.node 46 51 .leaf .leaf) (.node 56 58 .leaf (.node 57 58 .leaf (.node 59 60 .leaf .leaf)))))))
private theorem c232 : Closed deck s232 :=
  close_tree t232 (by decide +kernel)

private def s233 : State := deny s231 48 52

private def s234 : State := pick deck (pick deck s233 55) 56
private def t234 : Tree := .leaf
private theorem c234 : Closed deck s234 :=
  close_tree t234 (by decide +kernel)

private def s235 : State := deny s233 55 56

private def s236 : State := pick deck (pick deck s235 105) 107
private def t236 : Tree := (.node 13 15 .leaf (.node 57 58 .leaf (.node 56 58 .leaf .leaf)))
private theorem c236 : Closed deck s236 :=
  close_tree t236 (by decide +kernel)

private def s237 : State := deny s235 105 107

private def s238 : State := pick deck (pick deck s237 98) 103
private def t238 : Tree := (.node 107 108 .leaf (.node 105 108 (.node 61 62 .leaf (.node 63 64 .leaf (.node 63 67 (.node 79 83 .leaf (.node 56 58 .leaf (.node 50 53 .leaf .leaf))) (.node 50 53 .leaf (.node 56 58 .leaf (.node 58 59 .leaf (.node 75 79 (.node 83 88 .leaf (.node 67 69 .leaf (.node 86 91 .leaf .leaf))) .leaf))))))) (.node 111 112 .leaf (.node 19 21 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 63 67 (.node 79 83 .leaf (.node 56 58 .leaf (.node 50 53 .leaf (.node 110 111 .leaf (.node 113 114 .leaf (.node 129 133 (.node 11 12 .leaf (.node 7 9 .leaf .leaf)) (.node 125 127 .leaf .leaf))))))) (.node 50 53 (.node 80 81 .leaf .leaf) (.node 56 58 .leaf (.node 58 59 .leaf (.node 75 79 (.node 83 88 (.node 56 57 .leaf .leaf) (.node 67 69 .leaf (.node 86 91 (.node 48 49 .leaf (.node 51 52 (.node 132 133 .leaf (.node 131 133 .leaf (.node 88 93 .leaf .leaf))) .leaf)) (.node 110 111 .leaf (.node 113 114 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 34 36 (.node 129 131 (.node 11 12 .leaf .leaf) (.node 13 14 .leaf (.node 13 15 .leaf (.node 11 12 .leaf (.node 18 19 .leaf (.node 23 24 .leaf (.node 81 83 .leaf (.node 86 89 .leaf (.node 88 93 .leaf .leaf))))))))) .leaf)))))))) (.node 91 95 (.node 47 48 .leaf (.node 48 49 .leaf (.node 51 52 (.node 132 133 .leaf (.node 129 131 (.node 11 12 .leaf .leaf) (.node 32 34 (.node 13 14 .leaf (.node 13 15 .leaf (.node 11 12 .leaf (.node 18 19 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 131 133 (.node 86 88 .leaf .leaf) (.node 131 134 (.node 125 127 .leaf (.node 88 93 .leaf .leaf)) (.node 129 130 .leaf .leaf))))))))) .leaf))) .leaf))) .leaf))))))))))))
private theorem c238 : Closed deck s238 :=
  close_tree t238 (by decide +kernel)

private def s239 : State := deny s237 98 103
private def t239 : Tree := (.node 75 79 (.node 48 49 .leaf (.node 51 53 (.node 105 108 .leaf .leaf) (.node 83 88 (.node 61 62 .leaf (.node 111 112 .leaf (.node 4 6 .leaf .leaf))) (.node 42 44 (.node 117 118 (.node 14 15 .leaf .leaf) (.node 47 50 .leaf (.node 86 91 (.node 61 62 .leaf .leaf) .leaf))) (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 54 59 (.node 98 101 .leaf (.node 113 118 .leaf (.node 115 117 .leaf .leaf))) (.node 86 91 (.node 47 49 (.node 105 108 .leaf .leaf) (.node 51 52 (.node 132 133 .leaf (.node 108 110 .leaf (.node 108 109 .leaf (.node 104 110 (.node 30 31 .leaf (.node 19 21 .leaf (.node 88 93 .leaf (.node 94 96 .leaf .leaf)))) .leaf)))) .leaf)) (.node 81 83 (.node 96 97 .leaf .leaf) (.node 1 3 .leaf (.node 86 89 .leaf (.node 30 31 .leaf (.node 113 114 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 108 110 .leaf (.node 113 118 .leaf (.node 107 109 .leaf (.node 108 109 .leaf (.node 115 117 .leaf (.node 112 114 (.node 52 54 (.node 132 133 .leaf (.node 104 110 (.node 11 12 .leaf (.node 0 3 .leaf .leaf)) .leaf)) (.node 46 51 .leaf .leaf)) (.node 117 118 .leaf .leaf))))))))))))))))))))))) (.node 86 91 (.node 47 48 .leaf (.node 61 62 .leaf (.node 67 69 .leaf .leaf))) (.node 83 88 (.node 111 112 .leaf (.node 4 6 (.node 107 109 .leaf .leaf) (.node 48 49 .leaf (.node 51 53 .leaf (.node 107 109 .leaf (.node 108 109 .leaf .leaf)))))) (.node 96 97 .leaf (.node 1 3 .leaf (.node 61 62 .leaf (.node 66 68 .leaf (.node 113 114 .leaf (.node 111 112 .leaf (.node 110 111 .leaf (.node 108 110 .leaf (.node 113 118 (.node 86 89 .leaf .leaf) (.node 107 109 .leaf (.node 108 109 .leaf (.node 110 112 (.node 50 53 (.node 80 81 .leaf .leaf) (.node 56 58 (.node 80 81 .leaf .leaf) (.node 30 31 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 63 64 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 58 59 .leaf .leaf))))))))) (.node 115 117 .leaf (.node 30 31 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 63 64 .leaf (.node 66 67 .leaf (.node 63 65 .leaf (.node 63 67 .leaf (.node 58 59 .leaf .leaf))))))))))))))))))))))))
private theorem c239 : Closed deck s239 :=
  close_tree t239 (by decide +kernel)
private theorem c237 : Closed deck s237 :=
  branch 98 103 (by decide) c238 c239
private theorem c235 : Closed deck s235 :=
  branch 105 107 (by decide) c236 c237
private theorem c233 : Closed deck s233 :=
  branch 55 56 (by decide) c234 c235
private theorem c231 : Closed deck s231 :=
  branch 48 52 (by decide) c232 c233
private theorem c229 : Closed deck s229 :=
  branch 36 42 (by decide) c230 c231
private theorem c227 : Closed deck s227 :=
  branch 65 67 (by decide) c228 c229
private theorem c225 : Closed deck s225 :=
  branch 66 69 (by decide) c226 c227
private theorem c213 : Closed deck s213 :=
  branch 122 124 (by decide) c214 c225
private theorem c211 : Closed deck s211 :=
  branch 104 106 (by decide) c212 c213
private theorem c209 : Closed deck s209 :=
  branch 101 103 (by decide) c210 c211
private theorem c207 : Closed deck s207 :=
  branch 49 52 (by decide) c208 c209
private theorem c205 : Closed deck s205 :=
  branch 68 69 (by decide) c206 c207
private theorem c203 : Closed deck s203 :=
  branch 119 121 (by decide) c204 c205
private theorem c201 : Closed deck s201 :=
  branch 100 102 (by decide) c202 c203

private def s240 : State := deny s200 39 40

private def s241 : State := pick deck (pick deck s240 104) 106

private def s242 : State := pick deck (pick deck s241 117) 119
private def t242 : Tree := (.node 63 64 .leaf .leaf)
private theorem c242 : Closed deck s242 :=
  close_tree t242 (by decide +kernel)

private def s243 : State := deny s241 117 119

private def s244 : State := pick deck (pick deck s243 120) 121
private def t244 : Tree := .leaf
private theorem c244 : Closed deck s244 :=
  close_tree t244 (by decide +kernel)

private def s245 : State := deny s243 120 121

private def s246 : State := pick deck (pick deck s245 63) 64
private def t246 : Tree := (.node 81 82 (.node 19 21 .leaf (.node 13 15 .leaf .leaf)) (.node 66 69 (.node 101 102 .leaf (.node 99 101 (.node 13 15 .leaf (.node 19 21 .leaf (.node 22 24 .leaf .leaf))) (.node 96 97 .leaf (.node 88 90 .leaf (.node 89 90 .leaf (.node 88 89 .leaf .leaf)))))) (.node 48 52 .leaf (.node 132 133 .leaf (.node 110 111 .leaf (.node 30 31 .leaf (.node 19 21 .leaf (.node 127 129 .leaf (.node 121 125 (.node 5 7 .leaf .leaf) (.node 110 113 (.node 11 12 .leaf (.node 94 96 .leaf (.node 22 24 .leaf (.node 101 102 .leaf (.node 38 44 .leaf (.node 56 61 .leaf (.node 55 58 .leaf .leaf))))))) (.node 111 112 .leaf (.node 113 114 .leaf (.node 13 15 .leaf (.node 11 12 .leaf (.node 22 24 .leaf (.node 94 96 .leaf (.node 88 90 .leaf (.node 101 102 .leaf (.node 88 89 .leaf (.node 100 102 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))))))))))))))))))
private theorem c246 : Closed deck s246 :=
  close_tree t246 (by decide +kernel)

private def s247 : State := deny s245 63 64

private def s248 : State := pick deck (pick deck s247 61) 62
private def t248 : Tree := (.node 101 102 .leaf (.node 118 119 .leaf .leaf))
private theorem c248 : Closed deck s248 :=
  close_tree t248 (by decide +kernel)

private def s249 : State := deny s247 61 62

private def s250 : State := pick deck (pick deck s249 73) 74
private def t250 : Tree := .leaf
private theorem c250 : Closed deck s250 :=
  close_tree t250 (by decide +kernel)

private def s251 : State := deny s249 73 74

private def s252 : State := pick deck (pick deck s251 66) 69
private def t252 : Tree := (.node 119 121 (.node 101 102 .leaf (.node 84 85 .leaf (.node 45 50 .leaf (.node 113 114 .leaf (.node 109 111 (.node 22 24 .leaf (.node 14 18 .leaf .leaf)) (.node 14 18 .leaf (.node 22 24 .leaf .leaf))))))) (.node 101 102 (.node 23 24 .leaf (.node 30 31 .leaf (.node 36 38 .leaf .leaf))) (.node 84 85 .leaf (.node 88 90 (.node 0 2 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 132 133 .leaf (.node 113 114 .leaf (.node 109 111 (.node 18 19 .leaf (.node 23 24 .leaf .leaf)) .leaf)))))) (.node 132 133 .leaf (.node 88 89 .leaf (.node 89 90 .leaf (.node 30 31 .leaf (.node 80 81 .leaf (.node 74 75 .leaf (.node 71 73 .leaf (.node 70 72 (.node 127 129 .leaf .leaf) (.node 11 12 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 22 24 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 99 101 .leaf (.node 87 88 .leaf (.node 85 87 .leaf (.node 96 97 .leaf (.node 85 91 (.node 57 61 .leaf .leaf) .leaf)))))))))))))))))))))))
private theorem c252 : Closed deck s252 :=
  close_tree t252 (by decide +kernel)

private def s253 : State := deny s251 66 69
private def t253 : Tree := (.node 30 31 .leaf (.node 77 79 (.node 19 21 .leaf (.node 23 25 .leaf (.node 57 61 .leaf (.node 13 15 .leaf (.node 72 74 .leaf .leaf))))) (.node 19 21 (.node 74 75 .leaf .leaf) (.node 48 52 (.node 132 133 .leaf (.node 92 93 .leaf (.node 84 85 .leaf (.node 22 24 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 23 25 .leaf .leaf))))))) (.node 45 50 (.node 22 24 .leaf .leaf) (.node 92 93 .leaf (.node 84 85 .leaf (.node 13 15 (.node 74 75 .leaf (.node 71 73 .leaf (.node 88 90 .leaf (.node 100 102 .leaf .leaf)))) (.node 11 12 .leaf (.node 22 24 (.node 71 73 .leaf (.node 100 102 (.node 18 19 .leaf .leaf) (.node 18 19 .leaf (.node 111 112 .leaf (.node 113 114 .leaf (.node 115 116 .leaf (.node 110 113 .leaf (.node 122 123 .leaf (.node 119 121 .leaf (.node 124 125 .leaf (.node 119 120 .leaf (.node 127 129 .leaf (.node 132 133 .leaf (.node 132 134 .leaf .leaf)))))))))))))) (.node 22 23 (.node 110 113 .leaf .leaf) (.node 23 24 (.node 110 111 .leaf (.node 111 112 .leaf (.node 110 113 .leaf .leaf))) (.node 88 90 (.node 0 2 .leaf (.node 110 111 .leaf (.node 111 112 .leaf (.node 115 116 .leaf (.node 113 114 .leaf (.node 122 123 .leaf (.node 13 16 (.node 132 134 .leaf .leaf) (.node 23 25 .leaf (.node 114 116 (.node 119 120 .leaf (.node 124 125 .leaf (.node 127 129 .leaf (.node 130 132 .leaf .leaf)))) .leaf))))))))) (.node 94 96 (.node 7 11 .leaf .leaf) (.node 101 102 (.node 36 38 .leaf .leaf) (.node 100 102 (.node 2 3 .leaf (.node 23 25 .leaf (.node 110 111 .leaf (.node 74 75 .leaf (.node 71 73 .leaf (.node 80 81 .leaf (.node 76 77 .leaf (.node 16 18 (.node 122 123 .leaf (.node 113 118 .leaf (.node 132 134 .leaf .leaf))) (.node 7 9 .leaf .leaf))))))))) (.node 88 89 .leaf (.node 110 111 .leaf (.node 111 112 .leaf (.node 113 114 .leaf (.node 115 116 .leaf (.node 110 113 (.node 121 122 .leaf (.node 2 3 .leaf (.node 38 44 .leaf (.node 16 18 .leaf (.node 7 9 .leaf .leaf))))) (.node 122 123 .leaf (.node 119 121 (.node 14 18 .leaf .leaf) (.node 124 125 .leaf (.node 119 120 .leaf (.node 132 133 .leaf (.node 127 129 (.node 14 18 .leaf .leaf) (.node 132 134 .leaf (.node 123 125 (.node 131 132 .leaf (.node 16 18 (.node 74 75 .leaf (.node 94 95 .leaf (.node 86 91 .leaf (.node 83 88 .leaf (.node 78 82 .leaf .leaf))))) (.node 7 9 .leaf .leaf))) (.node 121 122 .leaf (.node 118 119 .leaf (.node 74 75 .leaf (.node 71 73 .leaf (.node 80 81 .leaf (.node 72 73 .leaf (.node 23 25 .leaf (.node 13 16 .leaf (.node 7 9 .leaf .leaf)))))))))))))))))))))))))))))))))))))))
private theorem c253 : Closed deck s253 :=
  close_tree t253 (by decide +kernel)
private theorem c251 : Closed deck s251 :=
  branch 66 69 (by decide) c252 c253
private theorem c249 : Closed deck s249 :=
  branch 73 74 (by decide) c250 c251
private theorem c247 : Closed deck s247 :=
  branch 61 62 (by decide) c248 c249
private theorem c245 : Closed deck s245 :=
  branch 63 64 (by decide) c246 c247
private theorem c243 : Closed deck s243 :=
  branch 120 121 (by decide) c244 c245
private theorem c241 : Closed deck s241 :=
  branch 117 119 (by decide) c242 c243

private def s254 : State := deny s240 104 106

private def s255 : State := pick deck (pick deck s254 104) 105
private def t255 : Tree := (.node 111 112 .leaf (.node 45 50 .leaf (.node 30 31 .leaf (.node 40 41 .leaf (.node 36 38 .leaf (.node 7 11 .leaf (.node 77 79 .leaf (.node 74 75 .leaf (.node 56 58 .leaf (.node 57 58 .leaf (.node 48 52 .leaf (.node 45 47 .leaf .leaf))))))))))))
private theorem c255 : Closed deck s255 :=
  close_tree t255 (by decide +kernel)

private def s256 : State := deny s254 104 105

private def s257 : State := pick deck (pick deck s256 92) 93
private def t257 : Tree := (.node 49 52 .leaf (.node 55 56 .leaf (.node 36 38 .leaf .leaf)))
private theorem c257 : Closed deck s257 :=
  close_tree t257 (by decide +kernel)

private def s258 : State := deny s256 92 93

private def s259 : State := pick deck (pick deck s258 77) 79
private def t259 : Tree := (.node 49 52 .leaf (.node 49 51 .leaf (.node 73 74 .leaf (.node 19 21 .leaf (.node 4 6 (.node 115 116 .leaf (.node 10 12 .leaf (.node 105 107 .leaf (.node 22 25 .leaf (.node 23 25 .leaf .leaf))))) (.node 57 61 .leaf (.node 13 15 (.node 105 107 .leaf (.node 22 25 .leaf .leaf)) (.node 22 25 (.node 119 121 .leaf (.node 122 123 .leaf (.node 119 120 .leaf (.node 72 74 .leaf .leaf)))) (.node 10 12 .leaf (.node 72 74 (.node 38 39 .leaf (.node 10 13 (.node 122 123 .leaf .leaf) (.node 23 25 .leaf .leaf))) (.node 9 11 (.node 2 6 (.node 71 73 .leaf .leaf) .leaf) (.node 23 25 .leaf (.node 38 39 .leaf (.node 117 119 .leaf (.node 120 121 .leaf (.node 113 114 .leaf (.node 115 116 .leaf (.node 110 111 .leaf (.node 112 116 (.node 119 120 .leaf (.node 119 121 .leaf (.node 122 124 (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 .leaf .leaf))) .leaf))) .leaf)))))))))))))))))))
private theorem c259 : Closed deck s259 :=
  close_tree t259 (by decide +kernel)

private def s260 : State := deny s258 77 79

private def s261 : State := pick deck (pick deck s260 74) 75
private def t261 : Tree := (.node 65 66 .leaf (.node 1 3 .leaf (.node 4 5 .leaf .leaf)))
private theorem c261 : Closed deck s261 :=
  close_tree t261 (by decide +kernel)

private def s262 : State := deny s260 74 75

private def s263 : State := pick deck (pick deck s262 84) 85
private def t263 : Tree := .leaf
private theorem c263 : Closed deck s263 :=
  close_tree t263 (by decide +kernel)

private def s264 : State := deny s262 84 85

private def s265 : State := pick deck (pick deck s264 71) 73
private def t265 : Tree := (.node 10 12 (.node 99 100 .leaf .leaf) (.node 57 59 .leaf (.node 27 29 .leaf (.node 36 38 .leaf (.node 1 3 .leaf (.node 4 5 .leaf (.node 61 62 .leaf (.node 22 24 .leaf (.node 29 31 .leaf (.node 22 25 .leaf (.node 23 25 .leaf .leaf)))))))))))
private theorem c265 : Closed deck s265 :=
  close_tree t265 (by decide +kernel)

private def s266 : State := deny s264 71 73

private def s267 : State := pick deck (pick deck s266 72) 73
private def t267 : Tree := .leaf
private theorem c267 : Closed deck s267 :=
  close_tree t267 (by decide +kernel)

private def s268 : State := deny s266 72 73

private def s269 : State := pick deck (pick deck s268 87) 88

private def s270 : State := pick deck (pick deck s269 56) 58
private def t270 : Tree := (.node 117 119 .leaf (.node 78 82 (.node 68 69 .leaf (.node 36 38 .leaf (.node 119 121 .leaf (.node 19 21 .leaf (.node 13 15 .leaf .leaf))))) (.node 49 52 .leaf (.node 68 69 .leaf (.node 119 121 .leaf (.node 122 124 (.node 132 133 .leaf (.node 94 95 .leaf (.node 129 130 .leaf (.node 111 112 .leaf (.node 107 109 .leaf (.node 110 111 .leaf (.node 112 114 .leaf (.node 113 114 .leaf .leaf)))))))) (.node 94 95 .leaf (.node 13 15 (.node 105 107 .leaf (.node 100 102 .leaf (.node 99 100 .leaf (.node 107 109 .leaf (.node 90 93 .leaf .leaf))))) (.node 19 21 .leaf (.node 22 25 (.node 90 95 .leaf .leaf) (.node 132 133 .leaf (.node 48 52 .leaf (.node 90 93 .leaf (.node 99 100 .leaf (.node 94 96 .leaf (.node 38 39 .leaf (.node 66 69 .leaf (.node 65 67 .leaf .leaf))))))))))))))))))
private theorem c270 : Closed deck s270 :=
  close_tree t270 (by decide +kernel)

private def s271 : State := deny s269 56 58

private def s272 : State := pick deck (pick deck s271 57) 58
private def t272 : Tree := (.node 78 82 .leaf (.node 117 119 .leaf (.node 52 54 .leaf (.node 112 114 (.node 67 69 .leaf .leaf) (.node 110 111 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 22 25 .leaf .leaf))))))))
private theorem c272 : Closed deck s272 :=
  close_tree t272 (by decide +kernel)

private def s273 : State := deny s271 57 58

private def s274 : State := pick deck (pick deck s273 59) 60
private def t274 : Tree := .leaf
private theorem c274 : Closed deck s274 :=
  close_tree t274 (by decide +kernel)

private def s275 : State := deny s273 59 60

private def s276 : State := pick deck (pick deck s275 65) 67
private def t276 : Tree := .leaf
private theorem c276 : Closed deck s276 :=
  close_tree t276 (by decide +kernel)

private def s277 : State := deny s275 65 67

private def s278 : State := pick deck (pick deck s277 13) 15
private def t278 : Tree := (.node 105 107 .leaf (.node 100 102 (.node 63 64 .leaf .leaf) (.node 68 69 .leaf (.node 64 66 (.node 78 82 .leaf (.node 76 77 .leaf (.node 71 74 .leaf (.node 69 74 .leaf .leaf)))) (.node 99 100 .leaf (.node 107 109 .leaf (.node 38 39 .leaf (.node 110 112 (.node 43 45 .leaf (.node 40 42 (.node 80 81 .leaf .leaf) (.node 45 48 .leaf .leaf))) (.node 103 106 .leaf (.node 94 95 .leaf (.node 80 81 (.node 22 25 .leaf .leaf) .leaf)))))))))))
private theorem c278 : Closed deck s278 :=
  close_tree t278 (by decide +kernel)

private def s279 : State := deny s277 13 15
private def t279 : Tree := (.node 19 21 .leaf (.node 22 25 (.node 119 121 .leaf (.node 122 123 .leaf (.node 119 120 .leaf (.node 80 81 .leaf (.node 15 16 .leaf (.node 30 32 (.node 132 134 .leaf (.node 95 98 .leaf .leaf)) .leaf)))))) (.node 38 39 .leaf (.node 80 81 (.node 73 74 .leaf (.node 94 95 .leaf (.node 99 100 .leaf (.node 117 119 .leaf (.node 120 121 .leaf (.node 122 123 .leaf (.node 110 111 .leaf (.node 107 109 .leaf (.node 111 112 .leaf (.node 112 114 (.node 119 121 .leaf (.node 119 120 .leaf (.node 124 125 .leaf (.node 71 74 .leaf (.node 72 74 .leaf .leaf))))) (.node 113 114 .leaf (.node 115 116 .leaf (.node 61 62 .leaf (.node 71 74 .leaf (.node 72 74 .leaf .leaf))))))))))))))) (.node 117 119 .leaf (.node 120 121 .leaf (.node 110 111 .leaf (.node 107 109 (.node 45 50 .leaf .leaf) (.node 111 112 .leaf (.node 110 112 (.node 119 120 .leaf (.node 73 74 .leaf (.node 99 100 (.node 45 50 .leaf (.node 36 38 .leaf .leaf)) (.node 107 108 .leaf (.node 105 107 (.node 36 38 .leaf .leaf) (.node 105 108 .leaf (.node 103 104 .leaf (.node 94 95 (.node 45 50 .leaf .leaf) (.node 101 102 (.node 36 38 .leaf (.node 23 24 .leaf (.node 98 104 .leaf .leaf))) (.node 100 102 (.node 63 64 (.node 78 82 .leaf .leaf) (.node 45 50 .leaf (.node 32 38 (.node 48 52 .leaf (.node 47 50 .leaf .leaf)) (.node 52 55 .leaf .leaf)))) (.node 61 62 .leaf (.node 63 64 (.node 78 82 .leaf .leaf) (.node 63 65 .leaf (.node 67 69 .leaf (.node 55 56 .leaf (.node 58 59 (.node 78 82 .leaf .leaf) (.node 91 92 .leaf (.node 114 119 (.node 43 45 .leaf (.node 55 58 (.node 132 133 .leaf (.node 76 77 .leaf (.node 40 42 .leaf .leaf))) (.node 38 44 .leaf (.node 13 16 .leaf (.node 121 124 .leaf (.node 122 124 .leaf .leaf)))))) .leaf)))))))))))))))))) (.node 108 109 .leaf (.node 115 116 .leaf (.node 113 114 .leaf (.node 99 100 (.node 63 64 .leaf .leaf) (.node 116 117 .leaf (.node 122 123 .leaf (.node 119 121 .leaf (.node 119 120 .leaf (.node 15 16 .leaf (.node 94 95 .leaf (.node 114 119 (.node 63 64 (.node 78 82 .leaf .leaf) (.node 58 59 (.node 78 82 .leaf .leaf) (.node 49 52 .leaf (.node 63 67 (.node 55 58 (.node 90 93 .leaf (.node 94 96 .leaf .leaf)) (.node 45 50 .leaf (.node 47 50 .leaf .leaf))) (.node 54 59 .leaf (.node 43 45 .leaf (.node 40 42 (.node 101 103 .leaf (.node 100 102 .leaf (.node 91 95 (.node 38 44 .leaf (.node 44 47 (.node 122 124 (.node 129 130 .leaf .leaf) .leaf) .leaf)) .leaf))) (.node 51 53 .leaf .leaf)))))))) (.node 55 56 .leaf (.node 61 62 .leaf (.node 63 64 (.node 78 82 .leaf .leaf) (.node 63 65 .leaf (.node 73 74 .leaf (.node 58 59 (.node 68 69 .leaf .leaf) (.node 66 69 .leaf (.node 63 67 .leaf (.node 54 59 .leaf .leaf))))))))))))))))))))))))))))))
private theorem c279 : Closed deck s279 :=
  close_tree t279 (by decide +kernel)
private theorem c277 : Closed deck s277 :=
  branch 13 15 (by decide) c278 c279
private theorem c275 : Closed deck s275 :=
  branch 65 67 (by decide) c276 c277
private theorem c273 : Closed deck s273 :=
  branch 59 60 (by decide) c274 c275
private theorem c271 : Closed deck s271 :=
  branch 57 58 (by decide) c272 c273
private theorem c269 : Closed deck s269 :=
  branch 56 58 (by decide) c270 c271

private def s280 : State := deny s268 87 88

private def s281 : State := pick deck (pick deck s280 65) 67
private def t281 : Tree := (.node 101 103 .leaf (.node 58 59 .leaf (.node 55 56 (.node 81 82 .leaf .leaf) (.node 101 102 .leaf (.node 103 104 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 111 112 .leaf (.node 105 108 .leaf (.node 110 111 .leaf (.node 113 114 .leaf (.node 118 119 .leaf (.node 68 70 .leaf .leaf)))))))))))))
private theorem c281 : Closed deck s281 :=
  close_tree t281 (by decide +kernel)

private def s282 : State := deny s280 65 67

private def s283 : State := pick deck (pick deck s282 99) 100
private def t283 : Tree := (.node 23 24 .leaf (.node 63 64 (.node 81 82 .leaf (.node 119 121 .leaf (.node 36 38 .leaf (.node 117 119 .leaf (.node 122 124 .leaf .leaf))))) (.node 36 38 (.node 119 121 .leaf (.node 122 124 (.node 47 50 .leaf .leaf) (.node 23 27 .leaf (.node 103 104 .leaf (.node 5 8 .leaf (.node 5 7 .leaf (.node 7 8 .leaf (.node 9 11 .leaf (.node 14 15 .leaf .leaf))))))))) (.node 40 45 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 47 50 .leaf (.node 103 104 .leaf (.node 1 3 .leaf (.node 94 96 .leaf (.node 91 92 .leaf (.node 119 121 .leaf (.node 120 121 .leaf (.node 113 114 .leaf (.node 18 20 .leaf (.node 4 5 .leaf (.node 117 119 .leaf (.node 122 123 .leaf (.node 119 120 .leaf (.node 115 116 .leaf (.node 110 111 .leaf (.node 122 124 .leaf (.node 123 124 .leaf .leaf)))))))))))))))))))))))
private theorem c283 : Closed deck s283 :=
  close_tree t283 (by decide +kernel)

private def s284 : State := deny s282 99 100

private def s285 : State := pick deck (pick deck s284 117) 119
private def t285 : Tree := (.node 12 14 .leaf (.node 63 64 .leaf (.node 67 69 .leaf (.node 58 59 .leaf (.node 63 67 (.node 68 70 .leaf .leaf) (.node 4 5 .leaf (.node 40 45 .leaf (.node 49 50 .leaf (.node 49 51 .leaf (.node 57 58 .leaf .leaf))))))))))
private theorem c285 : Closed deck s285 :=
  close_tree t285 (by decide +kernel)

private def s286 : State := deny s284 117 119

private def s287 : State := pick deck (pick deck s286 120) 121
private def t287 : Tree := (.node 18 20 .leaf (.node 12 14 .leaf .leaf))
private theorem c287 : Closed deck s287 :=
  close_tree t287 (by decide +kernel)

private def s288 : State := deny s286 120 121

private def s289 : State := pick deck (pick deck s288 113) 114
private def t289 : Tree := .leaf
private theorem c289 : Closed deck s289 :=
  close_tree t289 (by decide +kernel)

private def s290 : State := deny s288 113 114

private def s291 : State := pick deck (pick deck s290 115) 116
private def t291 : Tree := (.node 14 16 .leaf .leaf)
private theorem c291 : Closed deck s291 :=
  close_tree t291 (by decide +kernel)

private def s292 : State := deny s290 115 116

private def s293 : State := pick deck (pick deck s292 111) 112
private def t293 : Tree := (.node 11 12 .leaf (.node 63 64 (.node 81 82 .leaf (.node 119 121 .leaf (.node 30 31 .leaf (.node 19 21 .leaf (.node 88 89 .leaf (.node 122 124 .leaf .leaf)))))) (.node 45 50 .leaf (.node 30 31 .leaf (.node 19 21 .leaf (.node 22 24 .leaf (.node 23 24 .leaf (.node 36 38 .leaf (.node 40 41 .leaf (.node 119 121 .leaf (.node 119 120 .leaf (.node 122 124 (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 .leaf .leaf))) .leaf))))))))))))
private theorem c293 : Closed deck s293 :=
  close_tree t293 (by decide +kernel)

private def s294 : State := deny s292 111 112

private def s295 : State := pick deck (pick deck s294 110) 111
private def t295 : Tree := (.node 30 31 .leaf (.node 45 50 .leaf .leaf))
private theorem c295 : Closed deck s295 :=
  close_tree t295 (by decide +kernel)

private def s296 : State := deny s294 110 111

private def s297 : State := pick deck (pick deck s296 112) 114

private def s298 : State := pick deck (pick deck s297 63) 64
private def t298 : Tree := (.node 81 82 (.node 56 61 .leaf (.node 22 25 .leaf (.node 76 78 .leaf .leaf))) (.node 56 61 (.node 88 89 .leaf (.node 101 103 .leaf (.node 88 90 .leaf (.node 47 50 .leaf .leaf)))) (.node 119 121 (.node 88 89 .leaf (.node 14 18 .leaf (.node 22 24 .leaf (.node 22 25 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf)))))))) (.node 88 89 .leaf (.node 101 103 (.node 22 24 .leaf (.node 122 124 (.node 132 133 .leaf (.node 129 130 (.node 7 11 .leaf .leaf) .leaf)) .leaf)) (.node 88 90 (.node 0 2 .leaf (.node 22 23 .leaf (.node 122 124 (.node 132 133 .leaf (.node 129 130 .leaf .leaf)) (.node 132 133 .leaf (.node 40 42 (.node 100 102 .leaf (.node 108 110 .leaf .leaf)) .leaf))))) (.node 122 124 (.node 132 133 .leaf (.node 129 130 (.node 14 15 .leaf (.node 22 24 .leaf (.node 14 16 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 55 58 (.node 87 90 .leaf .leaf) (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))) (.node 22 24 .leaf (.node 78 82 .leaf (.node 78 81 .leaf (.node 55 58 (.node 87 90 .leaf .leaf) (.node 38 44 (.node 105 108 .leaf (.node 101 104 .leaf (.node 94 96 .leaf .leaf))) (.node 107 109 .leaf (.node 14 15 .leaf (.node 12 14 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 7 9 .leaf .leaf))))))))))))) (.node 132 133 .leaf (.node 55 58 (.node 87 90 (.node 22 23 .leaf (.node 7 9 .leaf .leaf)) (.node 78 82 .leaf (.node 78 81 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 .leaf (.node 107 109 .leaf (.node 103 104 .leaf (.node 98 101 .leaf (.node 100 102 .leaf .leaf)))))))))) (.node 78 82 .leaf (.node 78 81 .leaf (.node 38 44 (.node 105 108 .leaf (.node 101 104 .leaf (.node 94 96 .leaf .leaf))) (.node 107 109 .leaf (.node 107 108 .leaf (.node 105 108 .leaf (.node 105 107 .leaf (.node 103 104 .leaf (.node 102 104 (.node 11 12 .leaf (.node 22 24 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 9 11 .leaf .leaf))))) (.node 94 96 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 12 14 .leaf (.node 11 12 .leaf (.node 129 131 .leaf (.node 7 9 .leaf .leaf)))))))))))))))))))))))))
private theorem c298 : Closed deck s298 :=
  close_tree t298 (by decide +kernel)

private def s299 : State := deny s297 63 64

private def s300 : State := pick deck (pick deck s299 56) 58
private def t300 : Tree := (.node 81 82 (.node 22 25 .leaf .leaf) (.node 119 121 (.node 67 69 .leaf .leaf) (.node 122 124 (.node 132 133 .leaf (.node 67 69 (.node 22 24 .leaf .leaf) (.node 129 130 (.node 14 15 .leaf (.node 94 95 .leaf (.node 22 24 .leaf (.node 14 16 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf .leaf))))))))) (.node 94 95 .leaf (.node 22 24 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 .leaf (.node 107 109 .leaf (.node 103 104 .leaf (.node 98 101 .leaf (.node 100 102 .leaf .leaf)))))))))))) (.node 94 95 .leaf (.node 132 133 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 (.node 38 44 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 22 24 .leaf .leaf)))) (.node 107 109 .leaf (.node 103 104 .leaf (.node 98 101 .leaf (.node 100 102 (.node 98 104 (.node 11 12 .leaf .leaf) .leaf) (.node 101 103 .leaf (.node 88 90 .leaf (.node 87 90 .leaf (.node 38 44 .leaf (.node 93 94 .leaf (.node 129 131 .leaf (.node 78 80 .leaf (.node 80 82 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))))))))))))))))
private theorem c300 : Closed deck s300 :=
  close_tree t300 (by decide +kernel)

private def s301 : State := deny s299 56 58

private def s302 : State := pick deck (pick deck s301 51) 53
private def t302 : Tree := (.node 45 48 .leaf (.node 105 108 (.node 55 58 .leaf (.node 67 69 .leaf .leaf)) (.node 119 121 .leaf (.node 73 74 .leaf (.node 55 58 .leaf (.node 67 69 .leaf (.node 122 124 (.node 132 133 .leaf (.node 22 24 .leaf .leaf)) .leaf)))))))
private theorem c302 : Closed deck s302 :=
  close_tree t302 (by decide +kernel)

private def s303 : State := deny s301 51 53

private def s304 : State := pick deck (pick deck s303 73) 74
private def t304 : Tree := .leaf
private theorem c304 : Closed deck s304 :=
  close_tree t304 (by decide +kernel)

private def s305 : State := deny s303 73 74

private def s306 : State := pick deck (pick deck s305 119) 121
private def t306 : Tree := (.node 14 18 (.node 100 102 (.node 45 50 .leaf (.node 83 86 .leaf .leaf)) (.node 79 83 .leaf .leaf)) (.node 22 24 (.node 43 45 .leaf (.node 50 53 .leaf (.node 38 44 .leaf (.node 105 108 .leaf (.node 100 102 .leaf .leaf))))) (.node 22 25 (.node 43 45 .leaf (.node 50 53 .leaf (.node 7 11 .leaf (.node 0 2 .leaf .leaf)))) (.node 55 58 (.node 94 95 .leaf (.node 70 72 .leaf .leaf)) (.node 67 69 .leaf (.node 43 45 (.node 46 51 .leaf .leaf) (.node 0 2 .leaf (.node 5 7 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 38 44 (.node 105 108 (.node 7 11 .leaf .leaf) .leaf) (.node 7 11 .leaf (.node 76 77 .leaf (.node 2 5 .leaf (.node 70 72 .leaf (.node 70 73 .leaf (.node 105 108 .leaf .leaf)))))))))))))))))
private theorem c306 : Closed deck s306 :=
  close_tree t306 (by decide +kernel)

private def s307 : State := deny s305 119 121

private def s308 : State := pick deck (pick deck s307 119) 120
private def t308 : Tree := .leaf
private theorem c308 : Closed deck s308 :=
  close_tree t308 (by decide +kernel)

private def s309 : State := deny s307 119 120

private def s310 : State := pick deck (pick deck s309 122) 124

private def s311 : State := pick deck (pick deck s310 22) 24
private def t311 : Tree := (.node 105 108 (.node 13 17 (.node 132 134 .leaf (.node 98 100 .leaf .leaf)) (.node 43 45 .leaf (.node 132 134 .leaf (.node 132 133 .leaf (.node 129 130 (.node 0 2 .leaf .leaf) .leaf))))) (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 (.node 14 15 .leaf (.node 43 45 .leaf (.node 100 102 (.node 45 50 .leaf (.node 55 58 .leaf (.node 0 2 .leaf (.node 5 7 .leaf .leaf)))) (.node 55 58 .leaf (.node 101 103 .leaf (.node 0 2 .leaf (.node 5 7 (.node 79 83 .leaf .leaf) (.node 110 116 (.node 86 91 .leaf .leaf) (.node 98 103 (.node 13 14 .leaf (.node 10 11 .leaf (.node 11 12 .leaf .leaf))) .leaf))))))))) (.node 43 45 .leaf (.node 100 102 (.node 45 50 .leaf (.node 52 55 (.node 86 91 .leaf (.node 98 104 (.node 11 12 .leaf .leaf) .leaf)) (.node 57 58 .leaf (.node 55 58 .leaf (.node 47 50 .leaf .leaf))))) (.node 101 103 .leaf (.node 50 53 .leaf (.node 38 44 (.node 127 129 .leaf (.node 5 8 .leaf (.node 14 15 .leaf (.node 13 14 .leaf (.node 12 14 .leaf (.node 11 12 .leaf (.node 110 116 (.node 86 91 (.node 51 52 .leaf .leaf) .leaf) (.node 98 103 (.node 55 58 .leaf (.node 52 54 (.node 86 91 .leaf .leaf) (.node 67 69 .leaf .leaf))) .leaf)))))))) (.node 110 116 (.node 86 91 (.node 67 69 .leaf (.node 51 52 (.node 101 104 .leaf (.node 36 42 (.node 88 93 .leaf (.node 94 96 .leaf .leaf)) .leaf)) .leaf)) (.node 30 32 (.node 101 104 .leaf (.node 67 69 .leaf (.node 55 58 .leaf (.node 54 58 (.node 88 93 .leaf (.node 94 96 .leaf .leaf)) .leaf)))) .leaf)) (.node 67 69 .leaf (.node 55 58 .leaf (.node 54 58 (.node 86 91 (.node 51 52 (.node 36 42 (.node 88 93 .leaf .leaf) .leaf) .leaf) (.node 42 44 (.node 30 34 (.node 14 15 .leaf (.node 12 14 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 88 93 .leaf .leaf))))) .leaf) .leaf)) (.node 30 32 (.node 98 103 (.node 13 14 .leaf (.node 11 12 .leaf (.node 42 47 (.node 91 93 .leaf .leaf) .leaf))) .leaf) .leaf))))))))))))))
private theorem c311 : Closed deck s311 :=
  close_tree t311 (by decide +kernel)

private def s312 : State := deny s310 22 24

private def s313 : State := pick deck (pick deck s312 132) 133
private def t313 : Tree := (.node 12 14 .leaf .leaf)
private theorem c313 : Closed deck s313 :=
  close_tree t313 (by decide +kernel)

private def s314 : State := deny s312 132 133

private def s315 : State := pick deck (pick deck s314 132) 134
private def t315 : Tree := (.node 58 59 .leaf (.node 14 16 .leaf (.node 14 15 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 12 14 .leaf (.node 7 9 .leaf .leaf)))))))
private theorem c315 : Closed deck s315 :=
  close_tree t315 (by decide +kernel)

private def s316 : State := deny s314 132 134

private def s317 : State := pick deck (pick deck s316 129) 130
private def t317 : Tree := (.node 14 15 .leaf (.node 55 58 (.node 94 95 .leaf (.node 70 72 .leaf (.node 81 82 .leaf (.node 80 82 .leaf (.node 80 81 .leaf (.node 0 2 .leaf (.node 5 7 .leaf .leaf))))))) (.node 43 45 (.node 46 51 .leaf (.node 11 12 .leaf (.node 5 7 .leaf .leaf))) (.node 14 16 (.node 100 102 .leaf (.node 72 74 .leaf .leaf)) (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 0 2 .leaf (.node 5 7 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 (.node 7 11 .leaf (.node 13 17 .leaf (.node 76 77 .leaf (.node 70 72 .leaf .leaf)))) (.node 107 109 .leaf (.node 103 104 .leaf (.node 100 102 .leaf (.node 101 102 .leaf (.node 101 103 (.node 7 11 .leaf .leaf) (.node 76 77 .leaf (.node 24 26 .leaf (.node 22 26 .leaf (.node 28 30 (.node 110 116 (.node 70 72 .leaf (.node 70 73 .leaf .leaf)) (.node 70 72 .leaf (.node 70 73 .leaf .leaf))) (.node 70 72 .leaf .leaf))))))))))))))))))))))
private theorem c317 : Closed deck s317 :=
  close_tree t317 (by decide +kernel)

private def s318 : State := deny s316 129 130

private def s319 : State := pick deck (pick deck s318 55) 58
private def t319 : Tree := (.node 94 95 .leaf (.node 70 72 (.node 5 8 .leaf (.node 81 82 .leaf (.node 80 82 .leaf .leaf))) (.node 81 82 .leaf (.node 80 82 .leaf (.node 80 81 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 105 108 .leaf (.node 107 109 .leaf (.node 103 104 .leaf (.node 98 101 .leaf (.node 100 102 .leaf .leaf))))))))))))
private theorem c319 : Closed deck s319 :=
  close_tree t319 (by decide +kernel)

private def s320 : State := deny s318 55 58

private def s321 : State := pick deck (pick deck s320 67) 69
private def t321 : Tree := (.node 105 107 (.node 45 50 .leaf .leaf) (.node 107 108 .leaf (.node 105 108 (.node 0 2 .leaf (.node 7 11 .leaf .leaf)) (.node 107 109 .leaf (.node 103 104 .leaf (.node 14 15 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 12 14 .leaf (.node 7 9 .leaf (.node 43 45 .leaf (.node 50 53 .leaf (.node 47 50 .leaf (.node 47 49 .leaf .leaf))))))))))))))
private theorem c321 : Closed deck s321 :=
  close_tree t321 (by decide +kernel)

private def s322 : State := deny s320 67 69

private def s323 : State := pick deck (pick deck s322 43) 45
private def t323 : Tree := (.node 46 51 .leaf (.node 105 108 .leaf (.node 12 14 .leaf (.node 14 15 .leaf (.node 11 12 .leaf (.node 7 9 .leaf .leaf))))))
private theorem c323 : Closed deck s323 :=
  close_tree t323 (by decide +kernel)

private def s324 : State := deny s322 43 45

private def s325 : State := pick deck (pick deck s324 38) 44
private def t325 : Tree := (.node 105 108 (.node 0 2 .leaf (.node 7 11 .leaf (.node 54 58 (.node 70 72 .leaf (.node 47 50 .leaf (.node 51 52 (.node 110 116 .leaf .leaf) .leaf))) (.node 13 17 .leaf .leaf)))) (.node 98 101 (.node 102 104 .leaf .leaf) (.node 14 15 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 127 129 (.node 7 11 .leaf (.node 0 2 .leaf .leaf)) (.node 101 103 (.node 0 2 .leaf (.node 7 11 .leaf .leaf)) (.node 101 104 (.node 0 2 .leaf (.node 7 11 .leaf (.node 24 26 .leaf (.node 28 32 .leaf .leaf)))) (.node 54 58 (.node 72 74 (.node 0 3 .leaf (.node 22 26 .leaf (.node 80 81 .leaf .leaf))) (.node 81 82 .leaf (.node 70 72 (.node 5 8 .leaf .leaf) (.node 5 8 .leaf (.node 47 50 .leaf (.node 51 52 (.node 7 8 .leaf (.node 10 11 .leaf (.node 5 7 .leaf (.node 126 129 .leaf .leaf)))) (.node 126 129 .leaf .leaf))))))) (.node 5 8 .leaf (.node 72 74 (.node 0 3 .leaf .leaf) (.node 70 76 .leaf (.node 50 53 .leaf (.node 47 50 .leaf (.node 47 49 .leaf (.node 51 52 (.node 7 8 .leaf (.node 10 11 .leaf (.node 5 7 .leaf .leaf))) .leaf))))))))))))))))
private theorem c325 : Closed deck s325 :=
  close_tree t325 (by decide +kernel)

private def s326 : State := deny s324 38 44
private def t326 : Tree := (.node 14 15 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 12 14 .leaf (.node 7 9 (.node 105 107 .leaf (.node 100 102 .leaf (.node 79 80 .leaf (.node 107 109 .leaf (.node 91 95 (.node 51 52 (.node 36 42 (.node 84 86 .leaf (.node 83 88 .leaf .leaf)) .leaf) .leaf) (.node 17 19 .leaf (.node 12 17 (.node 3 5 .leaf (.node 0 6 .leaf .leaf)) .leaf))))))) (.node 105 107 (.node 24 26 .leaf (.node 36 38 .leaf .leaf)) (.node 107 108 .leaf (.node 105 108 (.node 0 2 .leaf (.node 7 11 .leaf (.node 13 17 .leaf (.node 110 116 .leaf .leaf)))) (.node 107 109 .leaf (.node 103 104 .leaf (.node 110 116 (.node 100 102 (.node 47 50 .leaf .leaf) (.node 98 101 (.node 102 104 .leaf .leaf) (.node 85 87 .leaf (.node 94 96 (.node 7 11 .leaf (.node 24 26 .leaf (.node 87 89 .leaf .leaf))) (.node 88 90 .leaf (.node 91 92 .leaf (.node 86 91 (.node 51 52 (.node 42 47 (.node 101 103 .leaf (.node 88 93 (.node 2 3 .leaf .leaf) .leaf)) .leaf) .leaf) (.node 72 74 (.node 0 3 .leaf .leaf) (.node 76 77 .leaf (.node 81 82 .leaf (.node 78 82 .leaf (.node 87 89 .leaf (.node 24 26 .leaf (.node 22 26 .leaf (.node 28 30 (.node 70 76 (.node 5 8 .leaf (.node 0 3 .leaf .leaf)) (.node 80 81 .leaf .leaf)) .leaf))))))))))))))) (.node 76 77 .leaf (.node 72 74 (.node 22 26 .leaf (.node 0 3 .leaf (.node 28 30 .leaf .leaf))) (.node 81 82 .leaf (.node 76 79 (.node 5 8 .leaf (.node 52 58 (.node 78 82 .leaf (.node 84 86 (.node 88 90 .leaf (.node 22 26 .leaf (.node 40 42 (.node 6 7 .leaf (.node 9 15 (.node 100 102 .leaf (.node 93 98 (.node 28 34 (.node 103 109 (.node 65 70 .leaf .leaf) .leaf) .leaf) .leaf)) .leaf)) .leaf))) (.node 87 89 .leaf .leaf))) .leaf)) (.node 78 81 .leaf (.node 24 26 .leaf (.node 22 26 .leaf (.node 28 30 (.node 101 103 .leaf (.node 100 102 .leaf (.node 103 106 .leaf (.node 88 93 (.node 2 3 .leaf .leaf) (.node 94 96 .leaf (.node 86 87 .leaf (.node 80 81 .leaf .leaf))))))) (.node 101 103 .leaf .leaf))))))))))))))))))))
private theorem c326 : Closed deck s326 :=
  close_tree t326 (by decide +kernel)
private theorem c324 : Closed deck s324 :=
  branch 38 44 (by decide) c325 c326
private theorem c322 : Closed deck s322 :=
  branch 43 45 (by decide) c323 c324
private theorem c320 : Closed deck s320 :=
  branch 67 69 (by decide) c321 c322
private theorem c318 : Closed deck s318 :=
  branch 55 58 (by decide) c319 c320
private theorem c316 : Closed deck s316 :=
  branch 129 130 (by decide) c317 c318
private theorem c314 : Closed deck s314 :=
  branch 132 134 (by decide) c315 c316
private theorem c312 : Closed deck s312 :=
  branch 132 133 (by decide) c313 c314
private theorem c310 : Closed deck s310 :=
  branch 22 24 (by decide) c311 c312

private def s327 : State := deny s309 122 124

private def s328 : State := pick deck (pick deck s327 105) 107
private def t328 : Tree := (.node 11 12 .leaf (.node 36 38 .leaf (.node 24 26 .leaf (.node 45 47 .leaf (.node 40 41 .leaf (.node 7 9 .leaf .leaf))))))
private theorem c328 : Closed deck s328 :=
  close_tree t328 (by decide +kernel)

private def s329 : State := deny s327 105 107

private def s330 : State := pick deck (pick deck s329 107) 108
private def t330 : Tree := .leaf
private theorem c330 : Closed deck s330 :=
  close_tree t330 (by decide +kernel)

private def s331 : State := deny s329 107 108

private def s332 : State := pick deck (pick deck s331 105) 108
private def t332 : Tree := (.node 0 2 .leaf (.node 7 11 (.node 79 80 .leaf .leaf) (.node 13 17 (.node 22 23 .leaf (.node 22 24 .leaf .leaf)) (.node 43 45 .leaf (.node 50 53 .leaf (.node 38 44 (.node 22 24 .leaf (.node 22 23 .leaf (.node 55 58 .leaf (.node 47 50 .leaf (.node 51 52 (.node 18 21 .leaf .leaf) (.node 67 69 .leaf .leaf)))))) (.node 55 58 .leaf (.node 67 69 .leaf (.node 22 24 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 18 21 .leaf (.node 56 61 .leaf (.node 54 58 (.node 70 72 .leaf .leaf) .leaf))))))))))))))
private theorem c332 : Closed deck s332 :=
  close_tree t332 (by decide +kernel)

private def s333 : State := deny s331 105 108

private def s334 : State := pick deck (pick deck s333 107) 109
private def t334 : Tree := (.node 45 50 .leaf (.node 23 24 .leaf (.node 55 58 .leaf (.node 57 58 .leaf .leaf))))
private theorem c334 : Closed deck s334 :=
  close_tree t334 (by decide +kernel)

private def s335 : State := deny s333 107 109

private def s336 : State := pick deck (pick deck s335 103) 104
private def t336 : Tree := .leaf
private theorem c336 : Closed deck s336 :=
  close_tree t336 (by decide +kernel)

private def s337 : State := deny s335 103 104

private def s338 : State := pick deck (pick deck s337 43) 45
private def t338 : Tree := (.node 46 51 .leaf (.node 22 24 .leaf (.node 12 14 .leaf (.node 14 15 .leaf (.node 11 12 .leaf (.node 7 9 .leaf .leaf))))))
private theorem c338 : Closed deck s338 :=
  close_tree t338 (by decide +kernel)

private def s339 : State := deny s337 43 45

private def s340 : State := pick deck (pick deck s339 50) 53
private def t340 : Tree := (.node 81 82 .leaf (.node 98 101 .leaf (.node 132 133 .leaf (.node 67 69 .leaf (.node 101 103 .leaf (.node 101 104 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 12 14 .leaf (.node 11 12 .leaf (.node 7 9 .leaf .leaf)))))))))))
private theorem c340 : Closed deck s340 :=
  close_tree t340 (by decide +kernel)

private def s341 : State := deny s339 50 53

private def s342 : State := pick deck (pick deck s341 13) 14
private def t342 : Tree := .leaf
private theorem c342 : Closed deck s342 :=
  close_tree t342 (by decide +kernel)

private def s343 : State := deny s341 13 14

private def s344 : State := pick deck (pick deck s343 14) 15
private def t344 : Tree := .leaf
private theorem c344 : Closed deck s344 :=
  close_tree t344 (by decide +kernel)

private def s345 : State := deny s343 14 15

private def s346 : State := pick deck (pick deck s345 11) 12
private def t346 : Tree := .leaf
private theorem c346 : Closed deck s346 :=
  close_tree t346 (by decide +kernel)

private def s347 : State := deny s345 11 12

private def s348 : State := pick deck (pick deck s347 12) 14
private def t348 : Tree := .leaf
private theorem c348 : Closed deck s348 :=
  close_tree t348 (by decide +kernel)

private def s349 : State := deny s347 12 14

private def s350 : State := pick deck (pick deck s349 38) 44
private def t350 : Tree := (.node 98 101 (.node 22 24 .leaf .leaf) (.node 22 24 .leaf (.node 22 23 .leaf (.node 22 25 .leaf (.node 101 103 .leaf (.node 5 8 .leaf (.node 55 58 (.node 72 74 .leaf (.node 81 82 .leaf .leaf)) (.node 47 50 .leaf (.node 51 52 (.node 7 8 .leaf (.node 5 7 .leaf (.node 10 11 .leaf (.node 16 18 .leaf (.node 101 104 (.node 7 11 .leaf (.node 0 2 .leaf (.node 1 2 .leaf .leaf))) (.node 72 74 (.node 0 3 .leaf .leaf) .leaf)))))) (.node 47 49 (.node 7 8 .leaf (.node 10 11 .leaf (.node 67 69 .leaf .leaf))) (.node 7 8 .leaf (.node 5 7 .leaf (.node 9 11 .leaf (.node 10 11 .leaf (.node 72 74 (.node 0 3 .leaf .leaf) .leaf)))))))))))))))
private theorem c350 : Closed deck s350 :=
  close_tree t350 (by decide +kernel)

private def s351 : State := deny s349 38 44

private def s352 : State := pick deck (pick deck s351 102) 104
private def t352 : Tree := (.node 98 101 .leaf (.node 98 100 (.node 22 24 (.node 45 50 .leaf (.node 17 19 (.node 55 58 .leaf (.node 57 58 .leaf .leaf)) (.node 2 3 .leaf .leaf))) (.node 45 50 .leaf (.node 23 24 .leaf (.node 47 50 (.node 22 23 .leaf .leaf) (.node 22 23 .leaf (.node 55 58 .leaf (.node 57 58 .leaf .leaf))))))) (.node 91 92 .leaf (.node 2 3 (.node 94 96 .leaf (.node 9 11 .leaf (.node 22 24 .leaf (.node 23 24 .leaf (.node 22 23 .leaf .leaf))))) (.node 7 9 (.node 79 80 .leaf (.node 132 134 .leaf (.node 22 24 .leaf (.node 23 24 .leaf (.node 22 23 .leaf .leaf))))) (.node 22 24 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 13 16 (.node 132 134 .leaf (.node 18 21 (.node 97 100 .leaf .leaf) .leaf)) (.node 96 97 .leaf (.node 94 96 (.node 7 11 .leaf .leaf) (.node 76 77 .leaf (.node 72 74 (.node 44 47 .leaf .leaf) (.node 67 69 .leaf (.node 55 58 .leaf (.node 52 54 (.node 132 133 .leaf (.node 47 50 .leaf (.node 101 107 .leaf (.node 78 82 .leaf (.node 88 93 (.node 70 76 (.node 9 15 (.node 126 131 (.node 36 42 (.node 58 61 (.node 107 110 (.node 119 122 (.node 81 82 .leaf (.node 84 86 (.node 12 17 (.node 44 47 (.node 28 32 (.node 91 95 .leaf (.node 91 96 .leaf .leaf)) (.node 27 32 (.node 91 95 .leaf (.node 91 96 .leaf .leaf)) (.node 20 26 (.node 91 95 .leaf (.node 91 96 .leaf .leaf)) .leaf))) .leaf) .leaf) .leaf)) .leaf) .leaf) .leaf) .leaf) (.node 125 131 (.node 36 42 (.node 110 116 (.node 47 51 (.node 81 82 .leaf (.node 84 86 (.node 30 32 (.node 12 17 (.node 91 95 .leaf (.node 91 96 .leaf .leaf)) .leaf) .leaf) .leaf)) .leaf) .leaf) .leaf) .leaf)) .leaf) .leaf) (.node 85 87 .leaf (.node 88 89 .leaf .leaf))))))) .leaf))))))))))))))))
private theorem c352 : Closed deck s352 :=
  close_tree t352 (by decide +kernel)

private def s353 : State := deny s351 102 104

private def s354 : State := pick deck (pick deck s353 22) 24
private def t354 : Tree := (.node 101 103 .leaf (.node 27 29 .leaf (.node 67 69 .leaf (.node 30 32 (.node 132 134 .leaf (.node 95 98 (.node 17 19 (.node 42 44 (.node 55 58 .leaf (.node 52 54 (.node 86 91 (.node 7 9 .leaf .leaf) (.node 7 9 .leaf .leaf)) (.node 7 9 .leaf .leaf))) (.node 7 9 .leaf .leaf)) (.node 129 131 (.node 5 7 .leaf .leaf) (.node 42 44 (.node 108 110 .leaf (.node 55 58 .leaf (.node 52 54 (.node 86 91 (.node 131 133 .leaf (.node 47 51 (.node 0 3 .leaf .leaf) .leaf)) (.node 56 61 .leaf (.node 131 133 .leaf (.node 58 61 (.node 15 20 .leaf .leaf) .leaf)))) (.node 15 20 .leaf .leaf)))) (.node 100 102 .leaf (.node 108 110 .leaf (.node 55 58 .leaf (.node 56 61 .leaf (.node 54 58 (.node 86 91 .leaf .leaf) .leaf)))))))) (.node 101 104 .leaf (.node 129 131 .leaf (.node 55 58 .leaf (.node 56 61 .leaf (.node 54 58 (.node 86 91 .leaf .leaf) .leaf))))))) (.node 95 98 (.node 17 19 (.node 55 58 .leaf (.node 7 9 .leaf .leaf)) (.node 55 58 .leaf (.node 56 61 .leaf (.node 54 58 (.node 132 133 .leaf (.node 86 91 .leaf .leaf)) .leaf)))) (.node 101 104 .leaf .leaf))))))
private theorem c354 : Closed deck s354 :=
  close_tree t354 (by decide +kernel)

private def s355 : State := deny s353 22 24

private def s356 : State := pick deck (pick deck s355 22) 23
private def t356 : Tree := (.node 101 103 .leaf (.node 129 131 .leaf .leaf))
private theorem c356 : Closed deck s356 :=
  close_tree t356 (by decide +kernel)

private def s357 : State := deny s355 22 23

private def s358 : State := pick deck (pick deck s357 23) 24
private def t358 : Tree := (.node 26 32 .leaf (.node 88 90 .leaf (.node 81 82 .leaf (.node 55 58 .leaf (.node 47 50 .leaf (.node 101 103 .leaf (.node 7 9 .leaf .leaf)))))))
private theorem c358 : Closed deck s358 :=
  close_tree t358 (by decide +kernel)

private def s359 : State := deny s357 23 24

private def s360 : State := pick deck (pick deck s359 22) 25
private def t360 : Tree := (.node 30 32 (.node 132 134 .leaf (.node 7 9 (.node 79 80 .leaf (.node 91 95 .leaf .leaf)) (.node 55 58 (.node 72 74 .leaf .leaf) (.node 67 69 .leaf (.node 47 50 .leaf (.node 95 98 (.node 51 52 (.node 88 90 .leaf (.node 91 93 (.node 2 3 .leaf .leaf) (.node 72 74 .leaf .leaf))) .leaf) (.node 72 74 .leaf (.node 76 79 (.node 51 52 (.node 40 42 (.node 2 6 .leaf .leaf) .leaf) .leaf) (.node 78 81 .leaf .leaf))))))))) (.node 7 9 (.node 79 80 .leaf .leaf) (.node 55 58 .leaf (.node 67 69 .leaf (.node 95 98 .leaf .leaf)))))
private theorem c360 : Closed deck s360 :=
  close_tree t360 (by decide +kernel)

private def s361 : State := deny s359 22 25
private def t361 : Tree := (.node 101 103 (.node 0 2 .leaf (.node 7 11 .leaf .leaf)) (.node 55 58 (.node 94 95 .leaf (.node 132 133 .leaf (.node 81 82 .leaf (.node 80 82 .leaf (.node 80 81 .leaf (.node 70 72 .leaf .leaf)))))) (.node 67 69 (.node 76 77 .leaf (.node 72 74 .leaf .leaf)) (.node 76 77 .leaf (.node 72 74 (.node 10 13 (.node 128 130 .leaf (.node 16 18 .leaf .leaf)) (.node 0 3 .leaf (.node 47 50 .leaf (.node 54 58 (.node 132 133 .leaf (.node 101 104 (.node 16 18 .leaf .leaf) .leaf)) .leaf)))) (.node 56 61 .leaf (.node 54 58 (.node 132 133 .leaf (.node 70 72 (.node 7 9 .leaf (.node 81 82 .leaf (.node 5 8 .leaf (.node 98 101 .leaf (.node 101 104 .leaf (.node 78 82 .leaf (.node 84 86 (.node 88 90 .leaf (.node 91 93 .leaf .leaf)) (.node 78 81 .leaf .leaf)))))))) (.node 81 82 .leaf (.node 98 101 .leaf (.node 101 104 (.node 16 18 .leaf (.node 7 11 .leaf (.node 0 2 .leaf (.node 1 2 .leaf .leaf)))) (.node 98 100 (.node 17 19 (.node 7 9 (.node 88 93 .leaf .leaf) (.node 88 93 (.node 9 12 (.node 86 91 .leaf (.node 78 82 .leaf (.node 71 74 .leaf (.node 91 95 (.node 2 3 .leaf .leaf) .leaf)))) .leaf) (.node 85 87 .leaf (.node 88 89 .leaf .leaf)))) (.node 14 16 .leaf (.node 13 16 (.node 88 93 .leaf (.node 85 87 .leaf (.node 88 89 .leaf .leaf))) (.node 7 9 .leaf .leaf)))) (.node 88 89 .leaf (.node 94 96 .leaf (.node 16 18 (.node 88 90 .leaf (.node 86 91 .leaf (.node 78 82 .leaf (.node 83 88 .leaf (.node 80 82 .leaf .leaf))))) (.node 7 9 .leaf (.node 129 131 (.node 5 7 .leaf .leaf) (.node 2 5 .leaf (.node 108 110 .leaf (.node 88 90 .leaf (.node 87 89 .leaf .leaf))))))))))))))) (.node 16 18 (.node 94 95 .leaf (.node 70 76 .leaf .leaf)) (.node 7 9 (.node 79 80 .leaf .leaf) (.node 81 82 .leaf (.node 88 90 .leaf (.node 85 87 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 70 76 (.node 5 8 .leaf (.node 0 3 .leaf .leaf)) (.node 133 134 .leaf (.node 131 132 .leaf (.node 129 131 (.node 5 7 .leaf .leaf) (.node 2 5 .leaf (.node 91 95 .leaf (.node 91 92 .leaf (.node 88 89 .leaf (.node 94 96 .leaf .leaf)))))))))))))))))))))))
private theorem c361 : Closed deck s361 :=
  close_tree t361 (by decide +kernel)
private theorem c359 : Closed deck s359 :=
  branch 22 25 (by decide) c360 c361
private theorem c357 : Closed deck s357 :=
  branch 23 24 (by decide) c358 c359
private theorem c355 : Closed deck s355 :=
  branch 22 23 (by decide) c356 c357
private theorem c353 : Closed deck s353 :=
  branch 22 24 (by decide) c354 c355
private theorem c351 : Closed deck s351 :=
  branch 102 104 (by decide) c352 c353
private theorem c349 : Closed deck s349 :=
  branch 38 44 (by decide) c350 c351
private theorem c347 : Closed deck s347 :=
  branch 12 14 (by decide) c348 c349
private theorem c345 : Closed deck s345 :=
  branch 11 12 (by decide) c346 c347
private theorem c343 : Closed deck s343 :=
  branch 14 15 (by decide) c344 c345
private theorem c341 : Closed deck s341 :=
  branch 13 14 (by decide) c342 c343
private theorem c339 : Closed deck s339 :=
  branch 50 53 (by decide) c340 c341
private theorem c337 : Closed deck s337 :=
  branch 43 45 (by decide) c338 c339
private theorem c335 : Closed deck s335 :=
  branch 103 104 (by decide) c336 c337
private theorem c333 : Closed deck s333 :=
  branch 107 109 (by decide) c334 c335
private theorem c331 : Closed deck s331 :=
  branch 105 108 (by decide) c332 c333
private theorem c329 : Closed deck s329 :=
  branch 107 108 (by decide) c330 c331
private theorem c327 : Closed deck s327 :=
  branch 105 107 (by decide) c328 c329
private theorem c309 : Closed deck s309 :=
  branch 122 124 (by decide) c310 c327
private theorem c307 : Closed deck s307 :=
  branch 119 120 (by decide) c308 c309
private theorem c305 : Closed deck s305 :=
  branch 119 121 (by decide) c306 c307
private theorem c303 : Closed deck s303 :=
  branch 73 74 (by decide) c304 c305
private theorem c301 : Closed deck s301 :=
  branch 51 53 (by decide) c302 c303
private theorem c299 : Closed deck s299 :=
  branch 56 58 (by decide) c300 c301
private theorem c297 : Closed deck s297 :=
  branch 63 64 (by decide) c298 c299

private def s362 : State := deny s296 112 114

private def s363 : State := pick deck (pick deck s362 59) 60
private def t363 : Tree := (.node 81 82 .leaf .leaf)
private theorem c363 : Closed deck s363 :=
  close_tree t363 (by decide +kernel)

private def s364 : State := deny s362 59 60

private def s365 : State := pick deck (pick deck s364 56) 58

private def s366 : State := pick deck (pick deck s365 81) 82
private def t366 : Tree := (.node 13 15 (.node 94 95 .leaf (.node 107 109 .leaf (.node 105 107 .leaf (.node 100 102 .leaf (.node 72 78 .leaf .leaf))))) (.node 19 21 .leaf (.node 68 69 .leaf (.node 22 25 .leaf (.node 72 78 .leaf .leaf)))))
private theorem c366 : Closed deck s366 :=
  close_tree t366 (by decide +kernel)

private def s367 : State := deny s365 81 82

private def s368 : State := pick deck (pick deck s367 68) 69
private def t368 : Tree := .leaf
private theorem c368 : Closed deck s368 :=
  close_tree t368 (by decide +kernel)

private def s369 : State := deny s367 68 69

private def s370 : State := pick deck (pick deck s369 94) 95
private def t370 : Tree := .leaf
private theorem c370 : Closed deck s370 :=
  close_tree t370 (by decide +kernel)

private def s371 : State := deny s369 94 95

private def s372 : State := pick deck (pick deck s371 49) 52
private def t372 : Tree := .leaf
private theorem c372 : Closed deck s372 :=
  close_tree t372 (by decide +kernel)

private def s373 : State := deny s371 49 52

private def s374 : State := pick deck (pick deck s373 48) 52
private def t374 : Tree := (.node 110 112 .leaf (.node 108 109 .leaf (.node 64 66 (.node 101 103 .leaf (.node 98 101 .leaf (.node 103 104 .leaf (.node 105 107 .leaf (.node 105 108 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))) .leaf)))
private theorem c374 : Closed deck s374 :=
  close_tree t374 (by decide +kernel)

private def s375 : State := deny s373 48 52

private def s376 : State := pick deck (pick deck s375 66) 69
private def t376 : Tree := (.node 119 121 (.node 18 20 .leaf (.node 63 64 (.node 78 82 .leaf (.node 78 81 .leaf .leaf)) .leaf)) (.node 110 113 (.node 132 133 .leaf (.node 101 103 .leaf (.node 98 101 .leaf (.node 87 90 .leaf (.node 103 104 .leaf (.node 105 107 .leaf (.node 105 108 .leaf (.node 2 3 .leaf .leaf)))))))) (.node 98 101 (.node 102 108 .leaf .leaf) (.node 101 103 .leaf (.node 132 133 .leaf (.node 103 104 .leaf (.node 105 108 (.node 109 113 .leaf (.node 98 100 (.node 22 24 .leaf .leaf) .leaf)) (.node 105 107 .leaf (.node 61 64 (.node 118 119 .leaf (.node 109 111 (.node 22 24 .leaf .leaf) .leaf)) (.node 63 64 (.node 78 82 .leaf (.node 78 81 (.node 13 15 .leaf (.node 19 21 .leaf (.node 22 25 .leaf .leaf))) (.node 88 90 .leaf (.node 87 90 .leaf (.node 118 119 .leaf (.node 118 121 (.node 28 29 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 14 15 .leaf (.node 18 20 .leaf (.node 22 24 .leaf (.node 22 25 .leaf .leaf))))))) .leaf)))))) (.node 88 90 .leaf (.node 87 90 .leaf (.node 129 131 (.node 4 5 .leaf (.node 11 12 .leaf (.node 14 15 .leaf .leaf))) (.node 1 3 .leaf (.node 109 111 (.node 22 24 .leaf .leaf) (.node 113 118 (.node 115 119 .leaf .leaf) .leaf))))))))))))))))
private theorem c376 : Closed deck s376 :=
  close_tree t376 (by decide +kernel)

private def s377 : State := deny s375 66 69
private def t377 : Tree := (.node 132 133 (.node 18 20 .leaf .leaf) (.node 101 103 (.node 22 24 .leaf .leaf) (.node 88 90 (.node 0 2 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 107 109 .leaf (.node 22 25 .leaf .leaf))))) (.node 87 90 (.node 10 12 .leaf (.node 6 7 .leaf .leaf)) (.node 93 94 .leaf (.node 119 121 (.node 18 20 .leaf .leaf) (.node 107 109 .leaf (.node 1 3 .leaf (.node 110 113 (.node 115 117 .leaf (.node 122 124 (.node 129 130 (.node 14 15 .leaf (.node 22 24 .leaf .leaf)) (.node 22 24 .leaf (.node 38 44 (.node 5 8 .leaf (.node 14 15 .leaf .leaf)) (.node 107 108 .leaf (.node 2 3 .leaf .leaf))))) (.node 61 62 .leaf (.node 30 31 .leaf (.node 19 21 .leaf (.node 2 3 .leaf (.node 38 44 .leaf (.node 95 98 (.node 13 14 .leaf (.node 11 12 .leaf (.node 22 24 .leaf (.node 23 24 .leaf (.node 22 23 .leaf .leaf))))) .leaf)))))))) (.node 98 101 .leaf (.node 100 102 (.node 61 63 .leaf .leaf) (.node 110 112 (.node 122 124 (.node 129 130 (.node 14 15 .leaf (.node 22 24 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 18 20 .leaf (.node 18 19 .leaf .leaf))))))) (.node 22 24 .leaf (.node 38 44 (.node 105 108 .leaf .leaf) (.node 63 67 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 103 104 .leaf (.node 105 108 .leaf .leaf)))))))) (.node 115 117 (.node 121 124 .leaf .leaf) (.node 61 62 .leaf (.node 105 107 .leaf (.node 107 108 .leaf (.node 103 104 .leaf (.node 105 108 .leaf (.node 30 31 .leaf (.node 38 44 .leaf (.node 129 131 (.node 11 12 .leaf (.node 14 15 .leaf .leaf)) (.node 101 104 .leaf (.node 78 80 .leaf (.node 80 82 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))))))))) (.node 122 124 (.node 28 29 .leaf (.node 129 130 (.node 14 15 .leaf (.node 22 24 .leaf (.node 66 68 .leaf (.node 37 42 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 18 20 .leaf (.node 18 19 .leaf .leaf))))))))) (.node 22 24 .leaf (.node 66 68 .leaf (.node 78 80 .leaf (.node 80 82 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf)))))))) (.node 61 62 .leaf (.node 38 39 .leaf (.node 129 131 (.node 4 5 .leaf (.node 11 12 .leaf (.node 14 15 .leaf (.node 5 7 .leaf .leaf)))) (.node 78 80 .leaf (.node 80 82 .leaf (.node 78 82 .leaf (.node 78 81 .leaf (.node 30 31 .leaf (.node 28 29 .leaf (.node 66 68 .leaf (.node 4 5 .leaf (.node 108 109 .leaf (.node 103 104 .leaf (.node 102 103 .leaf (.node 98 100 (.node 22 24 .leaf (.node 22 25 .leaf .leaf)) .leaf))))))))))))))))))))))))))))
private theorem c377 : Closed deck s377 :=
  close_tree t377 (by decide +kernel)
private theorem c375 : Closed deck s375 :=
  branch 66 69 (by decide) c376 c377
private theorem c373 : Closed deck s373 :=
  branch 48 52 (by decide) c374 c375
private theorem c371 : Closed deck s371 :=
  branch 49 52 (by decide) c372 c373
private theorem c369 : Closed deck s369 :=
  branch 94 95 (by decide) c370 c371
private theorem c367 : Closed deck s367 :=
  branch 68 69 (by decide) c368 c369
private theorem c365 : Closed deck s365 :=
  branch 81 82 (by decide) c366 c367

private def s378 : State := deny s364 56 58

private def s379 : State := pick deck (pick deck s378 57) 58
private def t379 : Tree := (.node 81 82 (.node 13 15 (.node 107 109 .leaf (.node 105 107 .leaf (.node 100 102 .leaf .leaf))) (.node 19 21 .leaf (.node 22 25 .leaf .leaf))) (.node 52 54 (.node 68 69 .leaf (.node 101 103 .leaf (.node 49 50 .leaf (.node 48 50 .leaf (.node 47 49 .leaf (.node 105 107 .leaf (.node 105 108 .leaf (.node 66 68 .leaf (.node 66 69 .leaf .leaf))))))))) (.node 68 69 .leaf (.node 132 133 (.node 18 20 .leaf .leaf) (.node 101 103 .leaf (.node 66 68 .leaf (.node 88 90 (.node 0 2 .leaf .leaf) (.node 87 90 (.node 10 12 .leaf (.node 13 15 .leaf (.node 19 21 .leaf (.node 4 6 .leaf (.node 93 98 .leaf .leaf))))) (.node 95 98 (.node 13 14 .leaf (.node 101 102 .leaf (.node 19 21 .leaf (.node 13 15 (.node 105 107 .leaf (.node 100 102 .leaf .leaf)) (.node 11 12 .leaf (.node 18 19 (.node 22 24 .leaf (.node 22 25 .leaf .leaf)) (.node 105 107 .leaf (.node 100 102 .leaf (.node 103 104 .leaf (.node 107 108 .leaf (.node 105 108 .leaf (.node 102 103 .leaf (.node 109 110 .leaf (.node 66 69 .leaf (.node 63 67 .leaf .leaf))))))))))))))) (.node 1 3 .leaf (.node 10 12 .leaf (.node 35 37 .leaf (.node 78 80 .leaf (.node 80 82 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))))))))))
private theorem c379 : Closed deck s379 :=
  close_tree t379 (by decide +kernel)

private def s380 : State := deny s378 57 58

private def s381 : State := pick deck (pick deck s380 46) 51
private def t381 : Tree := (.node 43 45 .leaf (.node 101 103 (.node 48 52 .leaf .leaf) (.node 132 133 (.node 18 20 .leaf .leaf) (.node 108 110 (.node 48 52 .leaf .leaf) (.node 53 55 (.node 105 108 .leaf (.node 131 133 (.node 28 29 .leaf (.node 119 121 .leaf (.node 115 117 .leaf .leaf))) .leaf)) (.node 48 52 .leaf (.node 38 39 .leaf (.node 108 109 .leaf (.node 101 104 (.node 13 15 .leaf (.node 19 21 .leaf (.node 22 24 .leaf .leaf))) (.node 119 121 (.node 18 20 .leaf .leaf) (.node 81 82 .leaf (.node 73 74 .leaf (.node 122 124 (.node 22 24 (.node 129 130 (.node 14 15 .leaf .leaf) .leaf) (.node 129 130 (.node 14 15 .leaf (.node 11 12 .leaf (.node 13 14 .leaf (.node 10 11 .leaf (.node 18 20 .leaf (.node 18 19 .leaf .leaf)))))) (.node 108 111 .leaf (.node 72 74 .leaf (.node 63 64 .leaf (.node 58 59 .leaf (.node 63 67 .leaf .leaf))))))) (.node 1 3 .leaf (.node 30 31 .leaf (.node 28 29 .leaf (.node 72 74 .leaf (.node 68 69 .leaf (.node 66 69 (.node 83 88 (.node 4 6 .leaf .leaf) (.node 80 82 .leaf (.node 80 81 .leaf .leaf))) (.node 78 81 .leaf (.node 76 79 (.node 19 21 .leaf (.node 4 5 .leaf (.node 4 6 .leaf .leaf))) (.node 80 82 .leaf (.node 61 62 .leaf (.node 88 90 .leaf (.node 4 5 .leaf (.node 129 131 (.node 11 12 .leaf (.node 14 15 .leaf .leaf)) (.node 11 12 .leaf (.node 10 12 .leaf (.node 13 14 .leaf (.node 13 15 .leaf (.node 14 15 .leaf (.node 18 20 .leaf (.node 19 21 .leaf (.node 7 9 .leaf (.node 22 24 .leaf (.node 17 18 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 22 25 .leaf .leaf)))))))))))))))))))))))))))))))))))))))
private theorem c381 : Closed deck s381 :=
  close_tree t381 (by decide +kernel)

private def s382 : State := deny s380 46 51

private def s383 : State := pick deck (pick deck s382 101) 103
private def t383 : Tree := (.node 22 24 (.node 64 66 .leaf (.node 30 31 .leaf (.node 106 107 .leaf (.node 108 110 .leaf (.node 116 117 .leaf (.node 43 45 .leaf (.node 0 2 .leaf (.node 6 7 (.node 122 123 .leaf (.node 132 134 .leaf (.node 126 131 .leaf .leaf))) .leaf)))))))) (.node 30 31 .leaf (.node 0 2 .leaf (.node 7 11 .leaf (.node 105 107 (.node 36 38 .leaf .leaf) (.node 107 108 .leaf (.node 106 107 .leaf (.node 108 110 .leaf (.node 116 117 .leaf (.node 63 64 (.node 78 82 .leaf .leaf) (.node 61 62 .leaf (.node 55 56 .leaf (.node 73 74 .leaf (.node 63 65 .leaf (.node 66 69 .leaf (.node 63 67 (.node 70 72 .leaf .leaf) (.node 58 59 .leaf (.node 122 123 .leaf (.node 43 46 .leaf (.node 70 72 .leaf .leaf))))))))))))))))))))
private theorem c383 : Closed deck s383 :=
  close_tree t383 (by decide +kernel)

private def s384 : State := deny s382 101 103

private def s385 : State := pick deck (pick deck s384 1) 3
private def t385 : Tree := .leaf
private theorem c385 : Closed deck s385 :=
  close_tree t385 (by decide +kernel)

private def s386 : State := deny s384 1 3

private def s387 : State := pick deck (pick deck s386 30) 31
private def t387 : Tree := .leaf
private theorem c387 : Closed deck s387 :=
  close_tree t387 (by decide +kernel)

private def s388 : State := deny s386 30 31

private def s389 : State := pick deck (pick deck s388 28) 29
private def t389 : Tree := .leaf
private theorem c389 : Closed deck s389 :=
  close_tree t389 (by decide +kernel)

private def s390 : State := deny s388 28 29

private def s391 : State := pick deck (pick deck s390 4) 5
private def t391 : Tree := (.node 107 109 .leaf (.node 122 123 .leaf (.node 106 107 .leaf (.node 106 109 .leaf .leaf))))
private theorem c391 : Closed deck s391 :=
  close_tree t391 (by decide +kernel)

private def s392 : State := deny s390 4 5

private def s393 : State := pick deck (pick deck s392 73) 74
private def t393 : Tree := .leaf
private theorem c393 : Closed deck s393 :=
  close_tree t393 (by decide +kernel)

private def s394 : State := deny s392 73 74

private def s395 : State := pick deck (pick deck s394 107) 109
private def t395 : Tree := (.node 45 50 .leaf (.node 63 64 (.node 81 82 .leaf .leaf) (.node 36 38 .leaf (.node 40 41 .leaf .leaf))))
private theorem c395 : Closed deck s395 :=
  close_tree t395 (by decide +kernel)

private def s396 : State := deny s394 107 109

private def s397 : State := pick deck (pick deck s396 100) 102
private def t397 : Tree := (.node 63 64 (.node 81 82 (.node 19 21 .leaf .leaf) (.node 88 89 .leaf (.node 88 90 (.node 0 2 .leaf (.node 13 15 .leaf (.node 19 21 .leaf .leaf))) (.node 132 133 .leaf (.node 57 61 .leaf (.node 55 58 (.node 87 90 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))) (.node 78 82 .leaf (.node 78 81 .leaf .leaf)))))))) (.node 49 52 .leaf (.node 45 50 (.node 22 24 .leaf .leaf) (.node 48 52 (.node 55 58 .leaf (.node 63 67 .leaf .leaf)) (.node 47 50 (.node 132 133 .leaf (.node 94 95 .leaf (.node 93 94 .leaf (.node 95 98 (.node 22 24 .leaf (.node 13 14 .leaf (.node 11 12 .leaf (.node 13 15 .leaf (.node 13 16 .leaf (.node 7 9 .leaf .leaf)))))) (.node 108 110 .leaf (.node 105 107 .leaf (.node 119 121 .leaf (.node 81 82 .leaf (.node 76 77 .leaf (.node 72 74 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf)))))))))))) (.node 108 110 .leaf (.node 95 98 (.node 22 24 (.node 18 19 .leaf (.node 13 14 .leaf (.node 17 19 (.node 11 12 .leaf (.node 110 113 .leaf (.node 91 93 .leaf .leaf))) .leaf))) (.node 88 90 (.node 0 2 .leaf .leaf) (.node 91 93 (.node 13 14 .leaf (.node 13 15 .leaf (.node 2 3 .leaf (.node 7 9 .leaf .leaf)))) (.node 13 14 .leaf (.node 11 12 .leaf (.node 13 15 .leaf (.node 13 16 .leaf (.node 7 9 .leaf (.node 72 74 .leaf .leaf))))))))) (.node 91 92 .leaf (.node 96 97 .leaf (.node 72 74 (.node 19 21 .leaf (.node 23 25 .leaf (.node 10 12 .leaf (.node 13 15 .leaf (.node 10 13 (.node 128 130 .leaf .leaf) .leaf))))) (.node 76 77 .leaf (.node 55 56 .leaf (.node 55 58 (.node 81 82 .leaf .leaf) (.node 57 61 .leaf (.node 63 67 (.node 56 57 .leaf (.node 55 57 (.node 110 112 (.node 81 82 .leaf (.node 78 82 .leaf (.node 85 87 .leaf .leaf))) .leaf) .leaf)) (.node 11 12 .leaf (.node 10 12 .leaf (.node 13 14 .leaf (.node 13 15 .leaf (.node 14 15 .leaf (.node 18 20 .leaf (.node 19 21 .leaf (.node 22 24 .leaf (.node 17 18 .leaf (.node 23 24 .leaf (.node 22 23 .leaf (.node 23 25 .leaf .leaf)))))))))))))))))))))))))))
private theorem c397 : Closed deck s397 :=
  close_tree t397 (by decide +kernel)

private def s398 : State := deny s396 100 102

private def s399 : State := pick deck (pick deck s398 98) 101
private def t399 : Tree := (.node 19 21 .leaf (.node 22 24 (.node 64 66 .leaf .leaf) (.node 0 2 .leaf (.node 7 11 .leaf (.node 102 108 .leaf (.node 102 107 .leaf (.node 109 110 .leaf (.node 38 39 .leaf (.node 116 117 .leaf (.node 94 95 .leaf (.node 63 64 (.node 78 82 .leaf .leaf) (.node 61 62 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 43 46 .leaf (.node 91 95 (.node 48 52 .leaf (.node 66 69 .leaf (.node 67 69 .leaf (.node 64 70 .leaf .leaf)))) (.node 88 90 .leaf (.node 88 89 .leaf (.node 122 123 .leaf (.node 66 69 .leaf (.node 67 69 .leaf (.node 68 70 .leaf (.node 54 59 .leaf .leaf)))))))))))))))))))))))
private theorem c399 : Closed deck s399 :=
  close_tree t399 (by decide +kernel)

private def s400 : State := deny s398 98 101

private def s401 : State := pick deck (pick deck s400 38) 39
private def t401 : Tree := (.node 5 8 .leaf (.node 42 44 .leaf .leaf))
private theorem c401 : Closed deck s401 :=
  close_tree t401 (by decide +kernel)

private def s402 : State := deny s400 38 39

private def s403 : State := pick deck (pick deck s402 18) 20
private def t403 : Tree := (.node 83 86 .leaf .leaf)
private theorem c403 : Closed deck s403 :=
  close_tree t403 (by decide +kernel)

private def s404 : State := deny s402 18 20

private def s405 : State := pick deck (pick deck s404 19) 21
private def t405 : Tree := (.node 68 69 .leaf (.node 64 66 (.node 81 82 .leaf (.node 105 108 .leaf (.node 110 113 .leaf .leaf))) (.node 122 123 .leaf (.node 105 108 .leaf (.node 113 118 .leaf (.node 110 112 .leaf .leaf))))))
private theorem c405 : Closed deck s405 :=
  close_tree t405 (by decide +kernel)

private def s406 : State := deny s404 19 21

private def s407 : State := pick deck (pick deck s406 17) 18
private def t407 : Tree := .leaf
private theorem c407 : Closed deck s407 :=
  close_tree t407 (by decide +kernel)

private def s408 : State := deny s406 17 18

private def s409 : State := pick deck (pick deck s408 11) 12
private def t409 : Tree := (.node 68 69 .leaf (.node 122 123 .leaf (.node 83 86 (.node 94 95 .leaf .leaf) (.node 105 107 .leaf (.node 64 66 .leaf .leaf)))))
private theorem c409 : Closed deck s409 :=
  close_tree t409 (by decide +kernel)

private def s410 : State := deny s408 11 12

private def s411 : State := pick deck (pick deck s410 10) 12
private def t411 : Tree := (.node 106 107 .leaf (.node 106 109 .leaf (.node 132 134 .leaf (.node 22 24 .leaf (.node 22 23 .leaf (.node 22 25 .leaf .leaf))))))
private theorem c411 : Closed deck s411 :=
  close_tree t411 (by decide +kernel)

private def s412 : State := deny s410 10 12

private def s413 : State := pick deck (pick deck s412 13) 14
private def t413 : Tree := (.node 103 106 .leaf (.node 68 69 .leaf (.node 83 86 .leaf (.node 122 123 .leaf (.node 64 66 .leaf .leaf)))))
private theorem c413 : Closed deck s413 :=
  close_tree t413 (by decide +kernel)

private def s414 : State := deny s412 13 14

private def s415 : State := pick deck (pick deck s414 14) 15
private def t415 : Tree := (.node 106 107 .leaf .leaf)
private theorem c415 : Closed deck s415 :=
  close_tree t415 (by decide +kernel)

private def s416 : State := deny s414 14 15

private def s417 : State := pick deck (pick deck s416 13) 15

private def s418 : State := pick deck (pick deck s417 105) 107
private def t418 : Tree := (.node 24 26 (.node 45 50 .leaf (.node 45 51 .leaf .leaf)) (.node 63 64 .leaf (.node 45 50 .leaf .leaf)))
private theorem c418 : Closed deck s418 :=
  close_tree t418 (by decide +kernel)

private def s419 : State := deny s417 105 107

private def s420 : State := pick deck (pick deck s419 68) 69
private def t420 : Tree := .leaf
private theorem c420 : Closed deck s420 :=
  close_tree t420 (by decide +kernel)

private def s421 : State := deny s419 68 69

private def s422 : State := pick deck (pick deck s421 64) 66
private def t422 : Tree := (.node 81 82 (.node 22 25 .leaf .leaf) (.node 88 89 .leaf (.node 85 87 .leaf (.node 88 93 (.node 4 6 (.node 76 77 .leaf (.node 112 116 .leaf (.node 78 82 .leaf (.node 71 74 .leaf (.node 69 74 .leaf .leaf))))) (.node 22 23 .leaf (.node 22 24 .leaf (.node 22 25 (.node 106 112 .leaf .leaf) (.node 98 100 .leaf .leaf))))) (.node 22 23 .leaf (.node 22 24 .leaf (.node 22 25 (.node 106 112 .leaf .leaf) (.node 76 77 .leaf (.node 63 69 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf .leaf))))))))))))
private theorem c422 : Closed deck s422 :=
  close_tree t422 (by decide +kernel)

private def s423 : State := deny s421 64 66
private def t423 : Tree := (.node 22 24 (.node 91 93 (.node 9 11 (.node 2 3 .leaf .leaf) (.node 110 112 (.node 43 45 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 63 67 .leaf .leaf)))) (.node 106 107 .leaf (.node 61 62 .leaf (.node 98 100 .leaf .leaf))))) (.node 110 112 (.node 43 45 .leaf (.node 50 53 .leaf (.node 86 91 (.node 61 62 .leaf (.node 55 56 .leaf .leaf)) (.node 88 93 (.node 4 6 .leaf .leaf) .leaf)))) (.node 103 106 .leaf (.node 43 45 .leaf (.node 75 79 (.node 83 88 .leaf (.node 48 49 .leaf (.node 40 42 (.node 100 105 (.node 67 69 .leaf .leaf) .leaf) (.node 39 42 .leaf .leaf)))) .leaf))))) (.node 22 23 (.node 103 106 .leaf .leaf) (.node 22 25 (.node 43 45 .leaf (.node 88 93 (.node 4 6 (.node 122 123 .leaf (.node 91 95 .leaf .leaf)) (.node 106 112 .leaf .leaf)) (.node 86 87 .leaf (.node 106 112 .leaf (.node 126 131 (.node 122 123 .leaf (.node 65 66 .leaf (.node 63 64 .leaf (.node 66 69 .leaf (.node 58 59 .leaf (.node 54 59 .leaf .leaf)))))) .leaf))))) (.node 43 45 (.node 7 9 .leaf .leaf) (.node 110 112 (.node 50 53 .leaf (.node 48 50 (.node 78 82 .leaf (.node 46 52 .leaf .leaf)) (.node 40 42 (.node 88 93 (.node 4 6 .leaf (.node 38 44 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 67 69 .leaf (.node 55 56 .leaf (.node 58 59 .leaf .leaf))))))) (.node 86 87 .leaf (.node 38 44 .leaf (.node 126 131 (.node 63 64 .leaf (.node 58 59 .leaf .leaf)) (.node 128 130 .leaf (.node 122 124 (.node 63 64 .leaf (.node 55 58 .leaf (.node 67 69 .leaf .leaf))) (.node 61 62 .leaf (.node 63 64 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 55 56 .leaf (.node 58 59 .leaf .leaf)))))))))))) (.node 88 90 .leaf (.node 91 93 (.node 9 11 .leaf .leaf) (.node 126 131 .leaf .leaf)))))) (.node 109 110 .leaf (.node 103 106 .leaf (.node 126 131 (.node 122 123 .leaf (.node 65 66 .leaf (.node 9 11 (.node 86 89 .leaf (.node 94 95 .leaf (.node 84 86 .leaf (.node 78 82 .leaf (.node 79 83 .leaf .leaf))))) (.node 5 8 .leaf (.node 5 7 .leaf (.node 6 7 (.node 91 93 (.node 48 50 .leaf (.node 66 69 .leaf (.node 54 59 .leaf .leaf))) (.node 63 64 .leaf (.node 66 69 .leaf (.node 58 59 .leaf (.node 54 59 .leaf .leaf))))) (.node 63 64 (.node 78 82 .leaf .leaf) (.node 66 69 .leaf (.node 58 59 .leaf (.node 54 59 .leaf .leaf)))))))))) (.node 128 130 .leaf (.node 88 90 .leaf (.node 91 93 (.node 9 11 .leaf .leaf) (.node 88 89 .leaf (.node 49 50 .leaf (.node 103 109 (.node 48 50 .leaf (.node 47 50 .leaf (.node 51 52 (.node 38 44 .leaf (.node 55 58 .leaf (.node 63 64 .leaf (.node 63 65 .leaf (.node 61 62 .leaf (.node 66 69 .leaf .leaf)))))) .leaf))) .leaf))))))))))))))
private theorem c423 : Closed deck s423 :=
  close_tree t423 (by decide +kernel)
private theorem c421 : Closed deck s421 :=
  branch 64 66 (by decide) c422 c423
private theorem c419 : Closed deck s419 :=
  branch 68 69 (by decide) c420 c421
private theorem c417 : Closed deck s417 :=
  branch 105 107 (by decide) c418 c419

private def s424 : State := deny s416 13 15

private def s425 : State := pick deck (pick deck s424 22) 24

private def s426 : State := pick deck (pick deck s425 68) 69
private def t426 : Tree := .leaf
private theorem c426 : Closed deck s426 :=
  close_tree t426 (by decide +kernel)

private def s427 : State := deny s425 68 69

private def s428 : State := pick deck (pick deck s427 64) 66
private def t428 : Tree := (.node 105 108 .leaf (.node 119 121 .leaf (.node 110 113 .leaf (.node 122 124 (.node 132 133 .leaf (.node 132 134 .leaf (.node 129 130 .leaf .leaf))) (.node 27 29 .leaf (.node 63 69 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf .leaf)))))))))
private theorem c428 : Closed deck s428 :=
  close_tree t428 (by decide +kernel)

private def s429 : State := deny s427 64 66

private def s430 : State := pick deck (pick deck s429 105) 108
private def t430 : Tree := (.node 11 13 (.node 122 123 .leaf (.node 132 134 .leaf (.node 0 2 .leaf (.node 6 7 .leaf .leaf)))) (.node 0 2 .leaf (.node 6 7 (.node 122 123 .leaf (.node 116 117 .leaf (.node 132 134 .leaf (.node 126 131 .leaf .leaf)))) .leaf)))
private theorem c430 : Closed deck s430 :=
  close_tree t430 (by decide +kernel)

private def s431 : State := deny s429 105 108

private def s432 : State := pick deck (pick deck s431 103) 106
private def t432 : Tree := (.node 63 64 .leaf (.node 110 113 .leaf (.node 107 111 .leaf .leaf)))
private theorem c432 : Closed deck s432 :=
  close_tree t432 (by decide +kernel)

private def s433 : State := deny s431 103 106

private def s434 : State := pick deck (pick deck s433 27) 29
private def t434 : Tree := .leaf
private theorem c434 : Closed deck s434 :=
  close_tree t434 (by decide +kernel)

private def s435 : State := deny s433 27 29

private def s436 : State := pick deck (pick deck s435 18) 19
private def t436 : Tree := (.node 88 93 (.node 4 6 .leaf .leaf) (.node 13 16 (.node 110 113 .leaf (.node 110 112 (.node 86 91 (.node 61 62 .leaf (.node 55 56 .leaf .leaf)) .leaf) (.node 75 79 (.node 48 49 .leaf (.node 83 88 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf (.node 54 59 .leaf .leaf)))))) .leaf))) (.node 110 113 .leaf (.node 110 112 (.node 124 126 (.node 129 130 .leaf .leaf) .leaf) (.node 75 79 (.node 48 49 .leaf (.node 67 69 .leaf (.node 63 65 .leaf (.node 61 62 .leaf (.node 54 59 .leaf .leaf))))) .leaf)))))
private theorem c436 : Closed deck s436 :=
  close_tree t436 (by decide +kernel)

private def s437 : State := deny s435 18 19

private def s438 : State := pick deck (pick deck s437 12) 14
private def t438 : Tree := (.node 106 107 .leaf (.node 122 123 .leaf (.node 83 86 .leaf .leaf)))
private theorem c438 : Closed deck s438 :=
  close_tree t438 (by decide +kernel)

private def s439 : State := deny s437 12 14

private def s440 : State := pick deck (pick deck s439 15) 16
private def t440 : Tree := .leaf
private theorem c440 : Closed deck s440 :=
  close_tree t440 (by decide +kernel)

private def s441 : State := deny s439 15 16

private def s442 : State := pick deck (pick deck s441 16) 17
private def t442 : Tree := .leaf
private theorem c442 : Closed deck s442 :=
  close_tree t442 (by decide +kernel)

private def s443 : State := deny s441 16 17

private def s444 : State := pick deck (pick deck s443 43) 45
private def t444 : Tree := (.node 49 52 .leaf (.node 48 52 .leaf (.node 7 9 .leaf .leaf)))
private theorem c444 : Closed deck s444 :=
  close_tree t444 (by decide +kernel)

private def s445 : State := deny s443 43 45

private def s446 : State := pick deck (pick deck s445 116) 117
private def t446 : Tree := .leaf
private theorem c446 : Closed deck s446 :=
  close_tree t446 (by decide +kernel)

private def s447 : State := deny s445 116 117

private def s448 : State := pick deck (pick deck s447 79) 83
private def t448 : Tree := (.node 49 52 .leaf (.node 61 62 .leaf (.node 48 49 .leaf (.node 88 93 (.node 56 57 .leaf (.node 66 69 .leaf .leaf)) (.node 94 96 .leaf (.node 56 57 .leaf (.node 66 69 .leaf .leaf)))))))
private theorem c448 : Closed deck s448 :=
  close_tree t448 (by decide +kernel)

private def s449 : State := deny s447 79 83

private def s450 : State := pick deck (pick deck s449 86) 91
private def t450 : Tree := (.node 67 69 (.node 55 56 .leaf (.node 48 52 .leaf (.node 49 52 .leaf (.node 119 121 .leaf (.node 45 50 .leaf .leaf))))) (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf (.node 47 48 .leaf (.node 132 133 .leaf (.node 132 134 .leaf (.node 88 93 (.node 9 15 (.node 122 123 .leaf (.node 126 131 .leaf .leaf)) .leaf) (.node 94 96 .leaf (.node 17 19 .leaf (.node 40 42 (.node 49 52 .leaf (.node 48 52 .leaf (.node 51 53 .leaf (.node 47 49 .leaf (.node 51 52 (.node 119 121 .leaf (.node 110 113 .leaf (.node 131 133 .leaf (.node 131 134 .leaf (.node 129 130 .leaf .leaf))))) (.node 56 57 .leaf .leaf)))))) (.node 39 42 .leaf (.node 40 41 .leaf .leaf)))))))))))))
private theorem c450 : Closed deck s450 :=
  close_tree t450 (by decide +kernel)

private def s451 : State := deny s449 86 91
private def t451 : Tree := (.node 17 19 (.node 110 113 .leaf (.node 88 93 (.node 124 126 .leaf (.node 122 123 .leaf (.node 61 62 .leaf (.node 118 123 (.node 63 64 .leaf (.node 100 105 (.node 63 67 .leaf (.node 58 59 .leaf .leaf)) .leaf)) (.node 55 56 .leaf (.node 49 52 .leaf (.node 63 64 .leaf (.node 48 52 .leaf (.node 50 53 .leaf (.node 48 49 .leaf (.node 54 59 .leaf (.node 42 44 (.node 126 128 (.node 66 69 .leaf (.node 58 59 .leaf .leaf)) .leaf) .leaf)))))))))))) (.node 124 126 .leaf (.node 122 123 .leaf (.node 118 123 (.node 100 105 (.node 63 64 .leaf (.node 50 53 .leaf (.node 38 44 .leaf (.node 66 68 .leaf (.node 63 67 .leaf (.node 58 59 .leaf .leaf)))))) .leaf) (.node 100 105 (.node 61 62 .leaf (.node 63 64 .leaf (.node 55 56 .leaf (.node 120 123 (.node 67 69 .leaf .leaf) .leaf)))) .leaf)))))) (.node 132 133 .leaf (.node 132 134 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 61 62 .leaf (.node 122 123 .leaf (.node 119 121 .leaf (.node 119 120 .leaf (.node 110 113 .leaf (.node 124 125 .leaf (.node 88 93 (.node 4 6 .leaf (.node 9 15 (.node 126 131 (.node 109 111 .leaf .leaf) (.node 128 130 .leaf (.node 109 111 .leaf .leaf))) (.node 63 64 .leaf (.node 48 52 .leaf (.node 50 53 .leaf (.node 48 49 .leaf (.node 42 44 (.node 129 131 (.node 124 127 .leaf .leaf) (.node 124 126 (.node 129 130 .leaf .leaf) .leaf)) (.node 39 42 .leaf .leaf)))))))) (.node 94 96 .leaf (.node 129 131 (.node 5 7 .leaf .leaf) (.node 133 134 .leaf (.node 131 132 .leaf (.node 124 126 (.node 63 64 .leaf (.node 129 130 (.node 10 11 .leaf .leaf) (.node 58 59 .leaf (.node 54 59 .leaf .leaf)))) (.node 121 125 .leaf (.node 48 52 .leaf (.node 56 57 .leaf (.node 53 55 (.node 131 133 (.node 115 117 .leaf (.node 46 50 .leaf (.node 49 50 .leaf .leaf))) (.node 127 129 .leaf (.node 48 49 .leaf (.node 47 48 .leaf (.node 46 50 .leaf (.node 42 44 (.node 100 105 (.node 32 38 .leaf (.node 34 40 (.node 109 111 .leaf .leaf) .leaf)) .leaf) .leaf)))))) (.node 42 44 (.node 47 50 .leaf (.node 51 52 (.node 65 66 .leaf (.node 123 126 (.node 63 64 .leaf (.node 58 59 .leaf .leaf)) (.node 125 131 (.node 37 40 .leaf (.node 63 64 .leaf (.node 66 68 .leaf (.node 58 59 .leaf .leaf)))) (.node 100 105 (.node 32 38 .leaf (.node 63 64 .leaf (.node 66 69 .leaf (.node 66 68 .leaf .leaf)))) .leaf)))) .leaf)) (.node 45 50 .leaf (.node 30 32 .leaf .leaf))))))))))))))))))))))))
private theorem c451 : Closed deck s451 :=
  close_tree t451 (by decide +kernel)
private theorem c449 : Closed deck s449 :=
  branch 86 91 (by decide) c450 c451
private theorem c447 : Closed deck s447 :=
  branch 79 83 (by decide) c448 c449
private theorem c445 : Closed deck s445 :=
  branch 116 117 (by decide) c446 c447
private theorem c443 : Closed deck s443 :=
  branch 43 45 (by decide) c444 c445
private theorem c441 : Closed deck s441 :=
  branch 16 17 (by decide) c442 c443
private theorem c439 : Closed deck s439 :=
  branch 15 16 (by decide) c440 c441
private theorem c437 : Closed deck s437 :=
  branch 12 14 (by decide) c438 c439
private theorem c435 : Closed deck s435 :=
  branch 18 19 (by decide) c436 c437
private theorem c433 : Closed deck s433 :=
  branch 27 29 (by decide) c434 c435
private theorem c431 : Closed deck s431 :=
  branch 103 106 (by decide) c432 c433
private theorem c429 : Closed deck s429 :=
  branch 105 108 (by decide) c430 c431
private theorem c427 : Closed deck s427 :=
  branch 64 66 (by decide) c428 c429
private theorem c425 : Closed deck s425 :=
  branch 68 69 (by decide) c426 c427

private def s452 : State := deny s424 22 24

private def s453 : State := pick deck (pick deck s452 7) 9
private def t453 : Tree := (.node 105 107 (.node 36 38 .leaf (.node 79 80 .leaf (.node 64 66 .leaf .leaf))) (.node 122 123 .leaf (.node 132 134 (.node 65 66 .leaf .leaf) (.node 103 106 (.node 113 118 .leaf (.node 63 64 .leaf (.node 79 80 .leaf .leaf))) (.node 79 80 .leaf (.node 68 69 .leaf (.node 64 66 (.node 88 93 (.node 122 124 .leaf .leaf) (.node 122 124 .leaf .leaf)) (.node 102 103 .leaf (.node 22 23 .leaf (.node 23 24 .leaf (.node 22 25 (.node 113 118 .leaf (.node 91 95 .leaf .leaf)) (.node 126 131 (.node 113 118 .leaf (.node 43 45 .leaf (.node 65 66 .leaf (.node 91 93 (.node 48 52 .leaf (.node 39 42 .leaf (.node 66 69 .leaf .leaf))) (.node 12 14 .leaf (.node 63 64 .leaf (.node 66 69 .leaf (.node 58 59 .leaf (.node 54 59 .leaf .leaf))))))))) (.node 128 130 .leaf (.node 91 93 (.node 61 62 .leaf (.node 55 56 .leaf (.node 49 52 .leaf (.node 48 52 .leaf (.node 84 86 (.node 67 69 .leaf .leaf) (.node 79 83 .leaf (.node 80 83 .leaf .leaf))))))) (.node 12 14 .leaf (.node 43 45 .leaf (.node 3 5 .leaf (.node 0 6 .leaf .leaf))))))))))))))))))
private theorem c453 : Closed deck s453 :=
  close_tree t453 (by decide +kernel)

private def s454 : State := deny s452 7 9

private def s455 : State := pick deck (pick deck s454 132) 133
private def t455 : Tree := (.node 35 37 .leaf (.node 12 14 .leaf (.node 37 39 .leaf (.node 0 2 .leaf (.node 5 7 .leaf .leaf)))))
private theorem c455 : Closed deck s455 :=
  close_tree t455 (by decide +kernel)

private def s456 : State := deny s454 132 133

private def s457 : State := pick deck (pick deck s456 132) 134
private def t457 : Tree := (.node 65 66 .leaf (.node 22 25 .leaf .leaf))
private theorem c457 : Closed deck s457 :=
  close_tree t457 (by decide +kernel)

private def s458 : State := deny s456 132 134

private def s459 : State := pick deck (pick deck s458 103) 104
private def t459 : Tree := .leaf
private theorem c459 : Closed deck s459 :=
  close_tree t459 (by decide +kernel)

private def s460 : State := deny s458 103 104

private def s461 : State := pick deck (pick deck s460 105) 107
private def t461 : Tree := (.node 36 38 .leaf (.node 24 26 .leaf (.node 40 41 .leaf (.node 45 50 .leaf (.node 45 51 .leaf .leaf)))))
private theorem c461 : Closed deck s461 :=
  close_tree t461 (by decide +kernel)

private def s462 : State := deny s460 105 107

private def s463 : State := pick deck (pick deck s462 107) 108
private def t463 : Tree := .leaf
private theorem c463 : Closed deck s463 :=
  close_tree t463 (by decide +kernel)

private def s464 : State := deny s462 107 108

private def s465 : State := pick deck (pick deck s464 105) 108
private def t465 : Tree := (.node 22 23 (.node 64 66 .leaf (.node 68 69 .leaf (.node 98 100 .leaf .leaf))) (.node 23 24 (.node 64 66 .leaf (.node 68 69 .leaf .leaf)) (.node 23 25 .leaf (.node 0 2 .leaf (.node 7 11 (.node 0 6 .leaf .leaf) (.node 11 13 (.node 122 123 .leaf (.node 68 69 .leaf (.node 64 66 .leaf .leaf))) (.node 6 7 (.node 122 123 .leaf (.node 116 117 .leaf (.node 64 66 .leaf (.node 122 124 .leaf .leaf)))) (.node 100 103 (.node 63 64 (.node 78 82 .leaf .leaf) (.node 61 62 .leaf (.node 55 56 .leaf (.node 43 46 .leaf (.node 66 69 .leaf (.node 63 67 .leaf (.node 58 59 .leaf .leaf))))))) (.node 61 62 .leaf (.node 63 64 .leaf (.node 55 56 .leaf (.node 68 69 .leaf (.node 43 46 .leaf (.node 76 77 .leaf (.node 72 74 (.node 0 6 .leaf .leaf) (.node 66 69 .leaf .leaf))))))))))))))))
private theorem c465 : Closed deck s465 :=
  close_tree t465 (by decide +kernel)

private def s466 : State := deny s464 105 108

private def s467 : State := pick deck (pick deck s466 106) 107
private def t467 : Tree := (.node 63 64 (.node 81 82 .leaf (.node 48 52 .leaf (.node 110 113 .leaf (.node 119 121 .leaf (.node 127 129 .leaf .leaf))))) (.node 94 96 .leaf (.node 88 90 (.node 0 2 .leaf .leaf) (.node 88 89 .leaf (.node 110 113 (.node 121 122 .leaf (.node 45 50 .leaf (.node 2 3 .leaf .leaf))) (.node 48 52 .leaf (.node 45 50 .leaf (.node 38 44 (.node 22 23 .leaf (.node 119 121 .leaf (.node 127 129 .leaf .leaf))) (.node 111 116 (.node 124 125 .leaf (.node 127 129 .leaf (.node 55 58 .leaf (.node 67 69 .leaf .leaf)))) (.node 22 23 .leaf (.node 23 24 .leaf (.node 23 25 .leaf (.node 13 16 .leaf .leaf)))))))))))))
private theorem c467 : Closed deck s467 :=
  close_tree t467 (by decide +kernel)

private def s468 : State := deny s466 106 107

private def s469 : State := pick deck (pick deck s468 109) 110
private def t469 : Tree := .leaf
private theorem c469 : Closed deck s469 :=
  close_tree t469 (by decide +kernel)

private def s470 : State := deny s468 109 110

private def s471 : State := pick deck (pick deck s470 116) 117
private def t471 : Tree := .leaf
private theorem c471 : Closed deck s471 :=
  close_tree t471 (by decide +kernel)

private def s472 : State := deny s470 116 117

private def s473 : State := pick deck (pick deck s472 22) 23
private def t473 : Tree := (.node 129 131 (.node 63 64 .leaf (.node 5 7 .leaf (.node 110 113 .leaf (.node 110 112 .leaf (.node 12 14 .leaf (.node 35 37 .leaf (.node 84 86 .leaf (.node 79 83 .leaf .leaf)))))))) (.node 64 66 .leaf (.node 68 69 .leaf .leaf)))
private theorem c473 : Closed deck s473 :=
  close_tree t473 (by decide +kernel)

private def s474 : State := deny s472 22 23

private def s475 : State := pick deck (pick deck s474 23) 24
private def t475 : Tree := (.node 64 66 (.node 81 82 .leaf .leaf) (.node 68 69 .leaf (.node 110 113 (.node 86 87 .leaf (.node 50 53 .leaf (.node 115 117 .leaf .leaf))) (.node 81 82 .leaf (.node 88 90 .leaf (.node 35 37 .leaf (.node 110 112 .leaf (.node 102 103 .leaf (.node 86 91 (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf .leaf))) (.node 78 82 .leaf (.node 83 88 (.node 75 79 .leaf (.node 78 81 .leaf .leaf)) .leaf)))))))))))
private theorem c475 : Closed deck s475 :=
  close_tree t475 (by decide +kernel)

private def s476 : State := deny s474 23 24

private def s477 : State := pick deck (pick deck s476 22) 25
private def t477 : Tree := (.node 18 19 (.node 68 69 .leaf (.node 64 66 (.node 88 93 (.node 4 6 .leaf .leaf) (.node 13 16 (.node 88 90 .leaf (.node 63 69 .leaf (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf .leaf))))) .leaf)) (.node 88 93 (.node 4 6 .leaf .leaf) (.node 86 87 .leaf (.node 13 16 (.node 88 90 .leaf (.node 86 91 (.node 67 69 .leaf .leaf) (.node 83 88 (.node 4 6 .leaf .leaf) (.node 78 82 .leaf .leaf)))) .leaf))))) (.node 43 45 .leaf (.node 95 98 (.node 30 32 (.node 119 121 .leaf (.node 113 118 (.node 86 87 .leaf (.node 80 81 .leaf .leaf)) (.node 115 117 (.node 7 11 .leaf .leaf) (.node 117 118 (.node 0 2 .leaf (.node 5 7 .leaf .leaf)) (.node 88 90 .leaf (.node 91 93 (.node 2 3 .leaf .leaf) (.node 72 74 .leaf .leaf))))))) (.node 88 90 .leaf (.node 91 93 (.node 2 3 .leaf .leaf) (.node 72 74 .leaf .leaf)))) (.node 30 32 (.node 119 121 .leaf (.node 113 118 (.node 50 53 .leaf (.node 86 87 .leaf (.node 86 89 .leaf (.node 80 81 .leaf (.node 81 82 .leaf .leaf))))) (.node 115 117 (.node 7 11 .leaf .leaf) (.node 117 118 (.node 0 2 .leaf (.node 5 7 .leaf .leaf)) (.node 72 74 .leaf (.node 61 62 .leaf (.node 63 64 .leaf (.node 55 56 .leaf (.node 68 69 .leaf (.node 70 76 (.node 0 3 .leaf .leaf) (.node 66 69 .leaf .leaf))))))))))) (.node 129 131 (.node 5 7 .leaf .leaf) (.node 61 62 .leaf (.node 55 56 .leaf (.node 63 64 (.node 81 82 .leaf .leaf) (.node 63 65 .leaf (.node 49 52 .leaf (.node 58 59 .leaf (.node 66 69 .leaf (.node 63 67 .leaf (.node 48 52 .leaf (.node 68 69 .leaf (.node 70 72 .leaf (.node 66 68 .leaf (.node 70 73 .leaf .leaf))))))))))))))))))
private theorem c477 : Closed deck s477 :=
  close_tree t477 (by decide +kernel)

private def s478 : State := deny s476 22 25

private def s479 : State := pick deck (pick deck s478 23) 25
private def t479 : Tree := (.node 20 26 .leaf (.node 110 112 .leaf .leaf))
private theorem c479 : Closed deck s479 :=
  close_tree t479 (by decide +kernel)

private def s480 : State := deny s478 23 25

private def s481 : State := pick deck (pick deck s480 13) 16

private def s482 : State := pick deck (pick deck s481 122) 123
private def t482 : Tree := .leaf
private theorem c482 : Closed deck s482 :=
  close_tree t482 (by decide +kernel)

private def s483 : State := deny s481 122 123

private def s484 : State := pick deck (pick deck s483 68) 69
private def t484 : Tree := .leaf
private theorem c484 : Closed deck s484 :=
  close_tree t484 (by decide +kernel)

private def s485 : State := deny s483 68 69

private def s486 : State := pick deck (pick deck s485 64) 66
private def t486 : Tree := (.node 122 124 (.node 129 130 (.node 18 19 .leaf (.node 7 11 .leaf (.node 2 5 .leaf .leaf))) (.node 18 19 .leaf (.node 88 89 .leaf (.node 85 87 .leaf (.node 88 93 .leaf .leaf))))) (.node 113 118 (.node 85 87 .leaf (.node 50 53 .leaf (.node 38 44 .leaf (.node 89 90 .leaf (.node 2 5 .leaf (.node 9 11 .leaf (.node 7 8 .leaf .leaf))))))) (.node 88 89 .leaf (.node 85 87 .leaf (.node 88 93 (.node 4 6 .leaf (.node 109 111 (.node 63 69 .leaf (.node 55 56 .leaf .leaf)) .leaf)) (.node 63 69 (.node 78 82 .leaf (.node 78 81 .leaf .leaf)) (.node 61 62 .leaf (.node 55 56 .leaf (.node 54 59 .leaf (.node 109 111 (.node 18 19 .leaf .leaf) .leaf))))))))))
private theorem c486 : Closed deck s486 :=
  close_tree t486 (by decide +kernel)

private def s487 : State := deny s485 64 66

private def s488 : State := pick deck (pick deck s487 122) 124
private def t488 : Tree := (.node 129 130 (.node 66 68 .leaf (.node 63 64 (.node 18 19 .leaf (.node 88 89 .leaf (.node 88 93 .leaf .leaf))) (.node 58 59 (.node 18 19 .leaf .leaf) (.node 18 19 (.node 94 95 .leaf .leaf) (.node 7 11 .leaf (.node 0 2 .leaf (.node 37 42 .leaf (.node 50 53 .leaf (.node 54 59 .leaf .leaf))))))))) (.node 18 19 (.node 94 95 .leaf .leaf) (.node 66 68 .leaf (.node 63 64 (.node 88 89 .leaf (.node 88 90 .leaf .leaf)) (.node 58 59 .leaf (.node 63 67 (.node 50 53 .leaf (.node 126 129 .leaf .leaf)) (.node 47 50 .leaf (.node 50 53 .leaf (.node 40 42 (.node 88 93 .leaf (.node 86 87 .leaf .leaf)) (.node 39 42 .leaf (.node 54 59 .leaf .leaf)))))))))))
private theorem c488 : Closed deck s488 :=
  close_tree t488 (by decide +kernel)

private def s489 : State := deny s487 122 124
private def t489 : Tree := (.node 113 118 (.node 86 87 .leaf (.node 85 87 .leaf (.node 50 53 .leaf (.node 38 44 .leaf (.node 2 5 (.node 73 75 (.node 78 82 .leaf (.node 98 103 (.node 67 69 .leaf .leaf) (.node 87 89 .leaf (.node 86 89 .leaf .leaf)))) .leaf) (.node 9 11 (.node 86 89 .leaf (.node 128 130 .leaf (.node 94 95 .leaf (.node 75 77 .leaf (.node 75 79 (.node 47 50 .leaf (.node 61 62 .leaf (.node 63 65 .leaf (.node 67 69 .leaf .leaf)))) .leaf))))) (.node 7 8 .leaf .leaf))))))) (.node 18 19 (.node 94 95 .leaf (.node 110 112 (.node 50 53 .leaf (.node 124 126 (.node 63 64 .leaf (.node 58 59 .leaf .leaf)) .leaf)) (.node 110 113 (.node 86 87 .leaf (.node 87 89 .leaf (.node 50 53 .leaf (.node 2 3 .leaf .leaf)))) (.node 103 109 (.node 50 53 .leaf (.node 48 52 .leaf (.node 38 44 .leaf (.node 56 57 .leaf (.node 49 52 .leaf (.node 47 50 .leaf (.node 88 90 .leaf (.node 86 91 (.node 61 62 .leaf .leaf) (.node 83 88 (.node 4 6 .leaf .leaf) (.node 80 82 .leaf (.node 78 82 .leaf .leaf))))))))))) .leaf)))) (.node 21 23 .leaf (.node 18 21 (.node 129 130 .leaf (.node 126 131 (.node 65 66 .leaf (.node 9 11 .leaf (.node 5 8 .leaf (.node 7 11 .leaf .leaf)))) (.node 125 131 (.node 66 68 .leaf (.node 63 64 .leaf (.node 58 59 .leaf (.node 37 42 .leaf (.node 50 53 .leaf (.node 54 59 .leaf .leaf)))))) .leaf))) (.node 88 90 (.node 0 2 .leaf .leaf) (.node 91 93 (.node 9 11 (.node 61 62 .leaf (.node 84 86 (.node 49 52 .leaf .leaf) (.node 78 82 .leaf .leaf))) (.node 61 62 .leaf (.node 55 56 .leaf (.node 48 52 .leaf (.node 49 52 .leaf (.node 48 49 .leaf (.node 85 87 .leaf (.node 84 86 .leaf (.node 78 82 .leaf (.node 83 88 (.node 47 49 .leaf (.node 51 52 (.node 66 69 .leaf .leaf) .leaf)) (.node 80 82 .leaf .leaf))))))))))) (.node 91 92 .leaf (.node 88 89 .leaf (.node 109 111 (.node 48 50 .leaf (.node 47 50 .leaf (.node 56 57 .leaf (.node 61 62 .leaf (.node 38 44 .leaf (.node 100 105 (.node 63 64 .leaf (.node 55 56 .leaf (.node 55 58 (.node 80 82 .leaf .leaf) (.node 66 69 .leaf (.node 63 67 .leaf .leaf))))) .leaf)))))) .leaf)))))))))
private theorem c489 : Closed deck s489 :=
  close_tree t489 (by decide +kernel)
private theorem c487 : Closed deck s487 :=
  branch 122 124 (by decide) c488 c489
private theorem c485 : Closed deck s485 :=
  branch 64 66 (by decide) c486 c487
private theorem c483 : Closed deck s483 :=
  branch 68 69 (by decide) c484 c485
private theorem c481 : Closed deck s481 :=
  branch 122 123 (by decide) c482 c483

private def s490 : State := deny s480 13 16

private def s491 : State := pick deck (pick deck s490 61) 62
private def t491 : Tree := .leaf
private theorem c491 : Closed deck s491 :=
  close_tree t491 (by decide +kernel)

private def s492 : State := deny s490 61 62

private def s493 : State := pick deck (pick deck s492 63) 64
private def t493 : Tree := (.node 81 82 (.node 66 69 .leaf .leaf) (.node 66 69 (.node 88 89 .leaf (.node 88 90 .leaf (.node 89 90 .leaf .leaf))) (.node 88 89 .leaf (.node 94 96 .leaf (.node 88 90 (.node 0 2 .leaf .leaf) (.node 119 121 .leaf (.node 78 82 .leaf (.node 78 81 .leaf .leaf))))))))
private theorem c493 : Closed deck s493 :=
  close_tree t493 (by decide +kernel)

private def s494 : State := deny s492 63 64

private def s495 : State := pick deck (pick deck s494 55) 56
private def t495 : Tree := .leaf
private theorem c495 : Closed deck s495 :=
  close_tree t495 (by decide +kernel)

private def s496 : State := deny s494 55 56

private def s497 : State := pick deck (pick deck s496 68) 69
private def t497 : Tree := .leaf
private theorem c497 : Closed deck s497 :=
  close_tree t497 (by decide +kernel)

private def s498 : State := deny s496 68 69

private def s499 : State := pick deck (pick deck s498 76) 77
private def t499 : Tree := .leaf
private theorem c499 : Closed deck s499 :=
  close_tree t499 (by decide +kernel)

private def s500 : State := deny s498 76 77

private def s501 : State := pick deck (pick deck s500 72) 74
private def t501 : Tree := (.node 4 6 .leaf (.node 0 3 (.node 78 80 .leaf (.node 122 123 .leaf (.node 94 96 .leaf (.node 124 126 .leaf .leaf)))) (.node 49 52 .leaf (.node 63 65 .leaf (.node 65 66 .leaf (.node 48 52 .leaf (.node 56 57 .leaf (.node 53 55 (.node 131 133 (.node 46 50 .leaf (.node 49 50 .leaf (.node 119 121 .leaf (.node 115 117 .leaf .leaf)))) (.node 119 121 .leaf (.node 110 113 (.node 87 89 .leaf .leaf) (.node 122 124 (.node 63 67 (.node 46 50 .leaf (.node 80 81 .leaf (.node 22 26 .leaf (.node 81 82 .leaf (.node 127 129 .leaf (.node 129 133 .leaf .leaf)))))) .leaf) (.node 110 112 (.node 115 117 .leaf .leaf) .leaf))))) (.node 47 50 .leaf (.node 122 123 .leaf (.node 119 121 (.node 14 18 .leaf .leaf) (.node 119 120 .leaf (.node 110 113 (.node 87 89 .leaf (.node 85 87 .leaf (.node 86 87 .leaf (.node 80 81 .leaf (.node 94 96 .leaf .leaf))))) (.node 124 125 .leaf (.node 102 103 .leaf (.node 122 124 (.node 129 130 (.node 22 26 .leaf (.node 59 62 (.node 50 53 .leaf (.node 54 56 .leaf (.node 53 57 .leaf (.node 80 81 .leaf (.node 81 82 .leaf (.node 78 82 .leaf (.node 80 82 .leaf (.node 81 83 .leaf .leaf)))))))) (.node 51 52 (.node 55 58 .leaf (.node 39 42 .leaf (.node 37 42 .leaf (.node 36 42 (.node 18 19 .leaf (.node 14 16 .leaf (.node 109 111 .leaf .leaf))) .leaf)))) .leaf))) (.node 63 67 .leaf .leaf)) (.node 123 124 .leaf (.node 110 112 (.node 115 117 .leaf (.node 67 69 .leaf .leaf)) (.node 27 29 .leaf (.node 133 134 .leaf (.node 66 69 .leaf (.node 63 67 .leaf .leaf))))))))))))))))))))))
private theorem c501 : Closed deck s501 :=
  close_tree t501 (by decide +kernel)

private def s502 : State := deny s500 72 74

private def s503 : State := pick deck (pick deck s502 66) 69
private def t503 : Tree := (.node 119 121 (.node 14 18 .leaf (.node 65 70 .leaf (.node 0 2 .leaf (.node 5 7 .leaf .leaf)))) (.node 110 113 (.node 85 87 .leaf (.node 89 90 .leaf .leaf)) (.node 65 70 .leaf (.node 81 82 .leaf (.node 85 87 .leaf (.node 129 131 (.node 5 7 .leaf (.node 70 72 (.node 7 11 .leaf (.node 78 82 .leaf (.node 83 88 (.node 109 111 .leaf .leaf) .leaf))) (.node 62 64 .leaf .leaf))) (.node 83 88 (.node 43 45 .leaf (.node 70 76 (.node 109 111 (.node 17 19 .leaf .leaf) .leaf) (.node 109 111 (.node 47 50 .leaf (.node 4 6 .leaf (.node 2 5 .leaf (.node 6 12 (.node 38 44 .leaf (.node 98 103 (.node 79 85 .leaf (.node 75 77 .leaf (.node 2 3 .leaf (.node 1 2 .leaf .leaf)))) .leaf)) .leaf)))) .leaf))) (.node 78 82 .leaf (.node 54 59 (.node 88 89 .leaf (.node 87 89 .leaf .leaf)) (.node 103 109 (.node 43 45 .leaf (.node 48 50 (.node 78 81 .leaf .leaf) (.node 38 44 .leaf (.node 98 100 (.node 70 72 .leaf (.node 80 82 .leaf (.node 80 81 .leaf .leaf))) (.node 89 90 .leaf (.node 96 97 .leaf .leaf)))))) (.node 89 90 .leaf .leaf)))))))))))
private theorem c503 : Closed deck s503 :=
  close_tree t503 (by decide +kernel)

private def s504 : State := deny s502 66 69

private def s505 : State := pick deck (pick deck s504 63) 65
private def t505 : Tree := .leaf
private theorem c505 : Closed deck s505 :=
  close_tree t505 (by decide +kernel)

private def s506 : State := deny s504 63 65

private def s507 : State := pick deck (pick deck s506 67) 69
private def t507 : Tree := (.node 119 121 .leaf (.node 110 113 .leaf (.node 122 124 (.node 55 58 .leaf (.node 45 50 .leaf (.node 55 57 .leaf (.node 47 50 .leaf .leaf)))) .leaf)))
private theorem c507 : Closed deck s507 :=
  close_tree t507 (by decide +kernel)

private def s508 : State := deny s506 67 69

private def s509 : State := pick deck (pick deck s508 58) 59
private def t509 : Tree := (.node 81 82 .leaf (.node 66 68 .leaf (.node 66 67 .leaf (.node 62 65 .leaf (.node 88 90 .leaf (.node 87 90 .leaf .leaf))))))
private theorem c509 : Closed deck s509 :=
  close_tree t509 (by decide +kernel)

private def s510 : State := deny s508 58 59

private def s511 : State := pick deck (pick deck s510 54) 59
private def t511 : Tree := (.node 88 89 .leaf (.node 101 104 .leaf (.node 49 52 .leaf (.node 70 72 .leaf .leaf))))
private theorem c511 : Closed deck s511 :=
  close_tree t511 (by decide +kernel)

private def s512 : State := deny s510 54 59

private def s513 : State := pick deck (pick deck s512 63) 67
private def t513 : Tree := (.node 68 70 (.node 119 121 (.node 5 7 .leaf (.node 14 18 .leaf .leaf)) (.node 127 129 (.node 5 7 .leaf (.node 14 18 .leaf .leaf)) (.node 113 118 .leaf (.node 88 90 .leaf (.node 88 89 .leaf (.node 85 87 .leaf (.node 89 90 .leaf (.node 0 3 .leaf .leaf)))))))) (.node 60 66 .leaf (.node 119 121 (.node 14 18 .leaf .leaf) (.node 110 113 (.node 2 3 .leaf (.node 94 96 .leaf .leaf)) (.node 127 129 (.node 14 18 .leaf .leaf) (.node 129 133 (.node 122 124 (.node 50 53 .leaf (.node 43 45 .leaf (.node 81 82 .leaf (.node 85 87 .leaf (.node 78 82 .leaf (.node 94 96 .leaf .leaf)))))) (.node 115 117 (.node 5 7 .leaf .leaf) (.node 50 53 .leaf (.node 43 45 .leaf (.node 81 82 .leaf (.node 85 87 .leaf (.node 78 82 .leaf (.node 71 74 .leaf .leaf)))))))) (.node 125 127 .leaf (.node 122 124 (.node 50 53 .leaf (.node 43 45 .leaf (.node 55 58 .leaf (.node 47 50 .leaf (.node 55 57 .leaf (.node 45 50 .leaf .leaf)))))) (.node 81 82 .leaf (.node 85 87 .leaf (.node 94 96 .leaf .leaf)))))))))))
private theorem c513 : Closed deck s513 :=
  close_tree t513 (by decide +kernel)

private def s514 : State := deny s512 63 67

private def s515 : State := pick deck (pick deck s514 66) 68
private def t515 : Tree := .leaf
private theorem c515 : Closed deck s515 :=
  close_tree t515 (by decide +kernel)

private def s516 : State := deny s514 66 68

private def s517 : State := pick deck (pick deck s516 81) 82
private def t517 : Tree := .leaf
private theorem c517 : Closed deck s517 :=
  close_tree t517 (by decide +kernel)

private def s518 : State := deny s516 81 82

private def s519 : State := pick deck (pick deck s518 102) 103
private def t519 : Tree := .leaf
private theorem c519 : Closed deck s519 :=
  close_tree t519 (by decide +kernel)

private def s520 : State := deny s518 102 103

private def s521 : State := pick deck (pick deck s520 70) 76
private def t521 : Tree := (.node 0 3 (.node 122 123 .leaf (.node 94 96 .leaf (.node 78 82 .leaf (.node 87 89 .leaf (.node 94 95 .leaf (.node 86 89 .leaf .leaf)))))) (.node 21 23 .leaf (.node 27 29 .leaf (.node 49 50 .leaf (.node 17 19 (.node 110 113 (.node 86 87 .leaf (.node 85 87 .leaf .leaf)) (.node 126 131 (.node 88 90 .leaf (.node 91 93 (.node 48 52 .leaf (.node 3 9 (.node 122 123 .leaf (.node 42 47 (.node 103 109 (.node 118 123 (.node 78 82 .leaf (.node 84 86 .leaf .leaf)) (.node 30 34 (.node 79 83 .leaf (.node 84 86 .leaf .leaf)) .leaf)) .leaf) .leaf)) .leaf)) (.node 78 82 .leaf .leaf))) .leaf)) (.node 122 123 .leaf (.node 119 121 (.node 14 18 .leaf .leaf) (.node 119 120 .leaf (.node 110 113 (.node 5 8 .leaf (.node 86 87 .leaf (.node 85 87 .leaf (.node 87 89 .leaf (.node 78 82 .leaf .leaf))))) (.node 124 125 .leaf (.node 91 92 .leaf (.node 88 90 (.node 0 6 .leaf .leaf) (.node 94 96 .leaf (.node 91 93 (.node 6 8 .leaf (.node 9 15 (.node 126 131 (.node 48 52 .leaf (.node 98 100 .leaf .leaf)) (.node 32 38 .leaf (.node 128 130 .leaf (.node 98 100 .leaf .leaf)))) (.node 48 52 .leaf (.node 49 52 .leaf (.node 48 49 .leaf (.node 44 47 (.node 85 87 .leaf (.node 49 53 .leaf (.node 32 38 .leaf (.node 30 34 (.node 84 86 .leaf (.node 83 88 (.node 122 124 (.node 129 130 .leaf .leaf) .leaf) .leaf)) (.node 29 34 .leaf .leaf))))) .leaf)))))) (.node 88 89 .leaf (.node 129 131 (.node 48 52 .leaf (.node 50 53 .leaf (.node 30 34 (.node 124 127 .leaf .leaf) (.node 29 34 .leaf .leaf)))) (.node 133 134 .leaf (.node 131 132 .leaf (.node 124 126 (.node 129 130 .leaf .leaf) .leaf)))))))))))))))))))
private theorem c521 : Closed deck s521 :=
  close_tree t521 (by decide +kernel)

private def s522 : State := deny s520 70 76
private def t522 : Tree := (.node 122 123 .leaf (.node 119 121 (.node 14 18 .leaf .leaf) (.node 119 120 .leaf (.node 110 113 (.node 2 3 .leaf (.node 115 117 .leaf (.node 122 124 (.node 129 130 (.node 10 11 .leaf .leaf) .leaf) .leaf))) (.node 124 125 .leaf (.node 122 124 (.node 129 130 (.node 10 11 .leaf (.node 0 2 .leaf (.node 5 7 .leaf .leaf))) (.node 40 45 .leaf (.node 50 53 .leaf (.node 91 92 .leaf (.node 24 26 .leaf (.node 22 26 .leaf (.node 42 44 (.node 47 50 .leaf (.node 51 53 .leaf (.node 47 49 .leaf (.node 51 52 (.node 55 58 .leaf (.node 114 116 (.node 32 38 (.node 127 129 .leaf (.node 5 8 .leaf (.node 10 11 .leaf (.node 7 8 .leaf (.node 5 7 .leaf .leaf))))) (.node 14 16 .leaf (.node 28 30 (.node 84 86 (.node 5 8 .leaf (.node 9 11 .leaf (.node 9 12 (.node 91 93 .leaf .leaf) (.node 6 7 (.node 91 93 .leaf .leaf) .leaf)))) (.node 83 88 (.node 2 3 .leaf .leaf) (.node 80 81 .leaf .leaf))) .leaf))) .leaf)) .leaf)))) (.node 34 36 .leaf .leaf)))))))) (.node 115 117 (.node 7 11 .leaf .leaf) (.node 123 124 .leaf (.node 117 118 .leaf (.node 133 134 .leaf (.node 43 46 .leaf (.node 131 132 .leaf (.node 129 131 (.node 5 7 .leaf .leaf) (.node 91 92 .leaf (.node 88 90 .leaf (.node 94 96 .leaf (.node 91 93 (.node 2 3 .leaf .leaf) (.node 88 89 .leaf (.node 87 89 .leaf (.node 35 37 .leaf (.node 103 109 (.node 47 50 .leaf (.node 48 52 .leaf (.node 49 50 .leaf (.node 50 53 .leaf (.node 51 52 (.node 38 44 .leaf (.node 55 58 .leaf (.node 40 42 .leaf .leaf))) (.node 56 57 .leaf .leaf)))))) .leaf)))))))))))))))))))))
private theorem c522 : Closed deck s522 :=
  close_tree t522 (by decide +kernel)
private theorem c520 : Closed deck s520 :=
  branch 70 76 (by decide) c521 c522
private theorem c518 : Closed deck s518 :=
  branch 102 103 (by decide) c519 c520
private theorem c516 : Closed deck s516 :=
  branch 81 82 (by decide) c517 c518
private theorem c514 : Closed deck s514 :=
  branch 66 68 (by decide) c515 c516
private theorem c512 : Closed deck s512 :=
  branch 63 67 (by decide) c513 c514
private theorem c510 : Closed deck s510 :=
  branch 54 59 (by decide) c511 c512
private theorem c508 : Closed deck s508 :=
  branch 58 59 (by decide) c509 c510
private theorem c506 : Closed deck s506 :=
  branch 67 69 (by decide) c507 c508
private theorem c504 : Closed deck s504 :=
  branch 63 65 (by decide) c505 c506
private theorem c502 : Closed deck s502 :=
  branch 66 69 (by decide) c503 c504
private theorem c500 : Closed deck s500 :=
  branch 72 74 (by decide) c501 c502
private theorem c498 : Closed deck s498 :=
  branch 76 77 (by decide) c499 c500
private theorem c496 : Closed deck s496 :=
  branch 68 69 (by decide) c497 c498
private theorem c494 : Closed deck s494 :=
  branch 55 56 (by decide) c495 c496
private theorem c492 : Closed deck s492 :=
  branch 63 64 (by decide) c493 c494
private theorem c490 : Closed deck s490 :=
  branch 61 62 (by decide) c491 c492
private theorem c480 : Closed deck s480 :=
  branch 13 16 (by decide) c481 c490
private theorem c478 : Closed deck s478 :=
  branch 23 25 (by decide) c479 c480
private theorem c476 : Closed deck s476 :=
  branch 22 25 (by decide) c477 c478
private theorem c474 : Closed deck s474 :=
  branch 23 24 (by decide) c475 c476
private theorem c472 : Closed deck s472 :=
  branch 22 23 (by decide) c473 c474
private theorem c470 : Closed deck s470 :=
  branch 116 117 (by decide) c471 c472
private theorem c468 : Closed deck s468 :=
  branch 109 110 (by decide) c469 c470
private theorem c466 : Closed deck s466 :=
  branch 106 107 (by decide) c467 c468
private theorem c464 : Closed deck s464 :=
  branch 105 108 (by decide) c465 c466
private theorem c462 : Closed deck s462 :=
  branch 107 108 (by decide) c463 c464
private theorem c460 : Closed deck s460 :=
  branch 105 107 (by decide) c461 c462
private theorem c458 : Closed deck s458 :=
  branch 103 104 (by decide) c459 c460
private theorem c456 : Closed deck s456 :=
  branch 132 134 (by decide) c457 c458
private theorem c454 : Closed deck s454 :=
  branch 132 133 (by decide) c455 c456
private theorem c452 : Closed deck s452 :=
  branch 7 9 (by decide) c453 c454
private theorem c424 : Closed deck s424 :=
  branch 22 24 (by decide) c425 c452
private theorem c416 : Closed deck s416 :=
  branch 13 15 (by decide) c417 c424
private theorem c414 : Closed deck s414 :=
  branch 14 15 (by decide) c415 c416
private theorem c412 : Closed deck s412 :=
  branch 13 14 (by decide) c413 c414
private theorem c410 : Closed deck s410 :=
  branch 10 12 (by decide) c411 c412
private theorem c408 : Closed deck s408 :=
  branch 11 12 (by decide) c409 c410
private theorem c406 : Closed deck s406 :=
  branch 17 18 (by decide) c407 c408
private theorem c404 : Closed deck s404 :=
  branch 19 21 (by decide) c405 c406
private theorem c402 : Closed deck s402 :=
  branch 18 20 (by decide) c403 c404
private theorem c400 : Closed deck s400 :=
  branch 38 39 (by decide) c401 c402
private theorem c398 : Closed deck s398 :=
  branch 98 101 (by decide) c399 c400
private theorem c396 : Closed deck s396 :=
  branch 100 102 (by decide) c397 c398
private theorem c394 : Closed deck s394 :=
  branch 107 109 (by decide) c395 c396
private theorem c392 : Closed deck s392 :=
  branch 73 74 (by decide) c393 c394
private theorem c390 : Closed deck s390 :=
  branch 4 5 (by decide) c391 c392
private theorem c388 : Closed deck s388 :=
  branch 28 29 (by decide) c389 c390
private theorem c386 : Closed deck s386 :=
  branch 30 31 (by decide) c387 c388
private theorem c384 : Closed deck s384 :=
  branch 1 3 (by decide) c385 c386
private theorem c382 : Closed deck s382 :=
  branch 101 103 (by decide) c383 c384
private theorem c380 : Closed deck s380 :=
  branch 46 51 (by decide) c381 c382
private theorem c378 : Closed deck s378 :=
  branch 57 58 (by decide) c379 c380
private theorem c364 : Closed deck s364 :=
  branch 56 58 (by decide) c365 c378
private theorem c362 : Closed deck s362 :=
  branch 59 60 (by decide) c363 c364
private theorem c296 : Closed deck s296 :=
  branch 112 114 (by decide) c297 c362
private theorem c294 : Closed deck s294 :=
  branch 110 111 (by decide) c295 c296
private theorem c292 : Closed deck s292 :=
  branch 111 112 (by decide) c293 c294
private theorem c290 : Closed deck s290 :=
  branch 115 116 (by decide) c291 c292
private theorem c288 : Closed deck s288 :=
  branch 113 114 (by decide) c289 c290
private theorem c286 : Closed deck s286 :=
  branch 120 121 (by decide) c287 c288
private theorem c284 : Closed deck s284 :=
  branch 117 119 (by decide) c285 c286
private theorem c282 : Closed deck s282 :=
  branch 99 100 (by decide) c283 c284
private theorem c280 : Closed deck s280 :=
  branch 65 67 (by decide) c281 c282
private theorem c268 : Closed deck s268 :=
  branch 87 88 (by decide) c269 c280
private theorem c266 : Closed deck s266 :=
  branch 72 73 (by decide) c267 c268
private theorem c264 : Closed deck s264 :=
  branch 71 73 (by decide) c265 c266
private theorem c262 : Closed deck s262 :=
  branch 84 85 (by decide) c263 c264
private theorem c260 : Closed deck s260 :=
  branch 74 75 (by decide) c261 c262
private theorem c258 : Closed deck s258 :=
  branch 77 79 (by decide) c259 c260
private theorem c256 : Closed deck s256 :=
  branch 92 93 (by decide) c257 c258
private theorem c254 : Closed deck s254 :=
  branch 104 105 (by decide) c255 c256
private theorem c240 : Closed deck s240 :=
  branch 104 106 (by decide) c241 c254
private theorem c200 : Closed deck s200 :=
  branch 39 40 (by decide) c201 c240
private theorem c198 : Closed deck s198 :=
  branch 39 41 (by decide) c199 c200
private theorem c172 : Closed deck s172 :=
  branch 36 37 (by decide) c173 c198
private theorem c148 : Closed deck s148 :=
  branch 31 32 (by decide) c149 c172
private theorem c74 : Closed deck s74 :=
  branch 26 27 (by decide) c75 c148
private theorem c72 : Closed deck s72 :=
  branch 20 21 (by decide) c73 c74
private theorem c70 : Closed deck s70 :=
  branch 60 62 (by decide) c71 c72
private theorem c68 : Closed deck s68 :=
  branch 111 113 (by decide) c69 c70
private theorem c66 : Closed deck s66 :=
  branch 26 28 (by decide) c67 c68
private theorem c64 : Closed deck s64 :=
  branch 95 96 (by decide) c65 c66
private theorem c62 : Closed deck s62 :=
  branch 96 98 (by decide) c63 c64
private theorem c60 : Closed deck s60 :=
  branch 127 128 (by decide) c61 c62
private theorem c58 : Closed deck s58 :=
  branch 125 126 (by decide) c59 c60
private theorem c56 : Closed deck s56 :=
  branch 74 76 (by decide) c57 c58
private theorem c54 : Closed deck s54 :=
  branch 71 72 (by decide) c55 c56
private theorem c52 : Closed deck s52 :=
  branch 82 83 (by decide) c53 c54
private theorem c50 : Closed deck s50 :=
  branch 85 86 (by decide) c51 c52
private theorem c48 : Closed deck s48 :=
  branch 34 35 (by decide) c49 c50
private theorem c46 : Closed deck s46 :=
  branch 82 84 (by decide) c47 c48
private theorem c44 : Closed deck s44 :=
  branch 90 91 (by decide) c45 c46
private theorem c42 : Closed deck s42 :=
  branch 90 92 (by decide) c43 c44
private theorem c40 : Closed deck s40 :=
  branch 44 46 (by decide) c41 c42
private theorem c38 : Closed deck s38 :=
  branch 42 43 (by decide) c39 c40
private theorem c36 : Closed deck s36 :=
  branch 53 54 (by decide) c37 c38
private theorem c34 : Closed deck s34 :=
  branch 21 22 (by decide) c35 c36
private theorem c32 : Closed deck s32 :=
  branch 60 61 (by decide) c33 c34
private theorem c30 : Closed deck s30 :=
  branch 41 42 (by decide) c31 c32
private theorem c28 : Closed deck s28 :=
  branch 77 78 (by decide) c29 c30
private theorem c26 : Closed deck s26 :=
  branch 83 84 (by decide) c27 c28
private theorem c24 : Closed deck s24 :=
  branch 27 28 (by decide) c25 c26
private theorem c22 : Closed deck s22 :=
  branch 112 113 (by decide) c23 c24
private theorem c20 : Closed deck s20 :=
  branch 19 20 (by decide) c21 c22
private theorem c18 : Closed deck s18 :=
  branch 75 76 (by decide) c19 c20
private theorem c16 : Closed deck s16 :=
  branch 0 1 (by decide) c17 c18
private theorem c14 : Closed deck s14 :=
  branch 29 30 (by decide) c15 c16
private theorem c12 : Closed deck s12 :=
  branch 35 36 (by decide) c13 c14
private theorem c10 : Closed deck s10 :=
  branch 70 71 (by decide) c11 c12
private theorem c8 : Closed deck s8 :=
  branch 114 115 (by decide) c9 c10
private theorem c6 : Closed deck s6 :=
  branch 54 55 (by decide) c7 c8
private theorem c4 : Closed deck s4 :=
  branch 46 47 (by decide) c5 c6
private theorem c2 : Closed deck s2 :=
  branch 52 53 (by decide) c3 c4
private theorem c0 : Closed deck s0 :=
  branch 43 44 (by decide) c1 c2

theorem exclude : Closed deck (start deck) := c0

end EpsNets3D.Transversals.Packed
