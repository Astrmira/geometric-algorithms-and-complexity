module

public import EpsNetsAnalysis.Transversals.Staircase.Payment

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

-- 长度以边数计。五个指数分成两个单位步长路径时，总边数为三。
def path (x : ℝ) (n : ℕ) : Set ℝ := {y | ∃ i : ℕ, i ≤ n ∧ y = x+i}

def support (S : Set ℝ) (t : ℝ) : Prop := t ∈ S ∨ t-1 ∈ S

variable {x y a b : ℝ} {n m : ℕ}

theorem path_width (ha : a ∈ path x n) (hb : b ∈ path x n) :
    a ≤ b+n := by
  obtain ⟨i,hi,rfl⟩ := ha
  obtain ⟨j,hj,rfl⟩ := hb
  have hi' : (i:ℝ) ≤ n := by exact_mod_cast hi
  linarith [Nat.cast_nonneg (α := ℝ) j]

theorem path_integral (ha : a ∈ path x n) (hb : b ∈ path x n) :
    ∃ i : ℤ, a-b = (i:ℝ) := by
  obtain ⟨i,_,rfl⟩ := ha
  obtain ⟨j,_,rfl⟩ := hb
  exact ⟨(i:ℤ)-j, by push_cast; ring⟩

theorem path_side (h0 : a ≠ 0) (h1 : a ≠ 1) (hi : ∃ i : ℤ, a = i) :
    a ≤ -1 ∨ 2 ≤ a := by
  obtain ⟨i,rfl⟩ := hi
  have hi0 : i ≠ 0 := by exact_mod_cast h0
  have hi1 : i ≠ 1 := by exact_mod_cast h1
  exact_mod_cast (show i ≤ -1 ∨ 2 ≤ i by omega)

theorem force_length (h0 : 0 ∈ path x n) (h1 : 1 ∈ path x n)
    (hside : a ≤ -1 ∨ 2 ≤ a) (ht : support (path x n) (a+a)) : 3 ≤ n := by
  have hh : (3:ℝ) ≤ n := by
    rcases ht with ht|ht <;> rcases hside with hu|hu <;>
      linarith only [hu, path_width h1 ht, path_width ht h0]
  exact_mod_cast hh

theorem only_vertex (ha : a ∈ path x 0) (hb : b ∈ path x 0) : a = b := by
  linarith [path_width ha hb, path_width hb ha, Nat.cast_zero (R := ℝ)]

-- 22 冗余要求 2a 在 A 的稀疏支撑上，若 a 位于 B 就还必须发生跨路径碰撞。
theorem no_crossing (hs : n+m=3) (h0 : 0 ∈ path x n) (h1 : 1 ∈ path x n)
    (ha0 : a ≠ 0) (ha1 : a ≠ 1) (ha : a ∈ path y m)
    (ht : support (path x n) (a+a)) (hb : support (path y m) (a+a)) : False := by
  have hi : ∃ i : ℤ, a = i := by
    rcases hb with heu|heu
    · obtain ⟨i,hi⟩ := path_integral heu ha
      exact ⟨i,by linarith⟩
    obtain ⟨i,hi⟩ := path_integral heu ha
    exact ⟨i+1,by push_cast; linarith⟩
  have hn := force_length h0 h1 (path_side ha0 ha1 hi) ht
  have hzero : m = 0 := by omega
  subst m
  rcases hb with hb|hb
  · exact ha0 (by linarith only [only_vertex ha hb])
  exact ha1 (by linarith only [only_vertex ha hb])

-- 同时加入 22、23。两个新增权重不可能都落在可使梯度冗余的支撑中。
theorem eleven (hs : n+m=3) (h0 : 0 ∈ path x n) (h1 : 1 ∈ path x n)
    (ha0 : a ≠ 0) (ha1 : a ≠ 1) (hb0 : b ≠ 0) (hb1 : b ≠ 1) (hne : a ≠ b)
    (ht : support (path x n) (a+a))
    (ha : a ∈ path x n ∨ a ∈ path y m ∧ support (path y m) (a+a))
    (hb : b ∈ path x n ∧ support (path x n) (a+b) ∨
          b ∈ path y m ∧ support (path y m) (a+b)) : False := by
  rcases ha with ha|⟨ha,hh⟩
  case inr => exact no_crossing hs h0 h1 ha0 ha1 ha ht hh
  have hu := path_side ha0 ha1 (by simpa using path_integral ha h0)
  have hn := force_length h0 h1 hu ht
  have hzero : m = 0 := by omega
  subst m
  have hn' : n = 3 := by omega
  subst n
  rcases hb with ⟨hb,he⟩|⟨hb,he⟩
  · have hv := path_side hb0 hb1 (by simpa using path_integral hb h0)
    rcases lt_or_gt_of_ne hne with hlt|hlt <;> rcases hu with hu|hu <;>
      rcases hv with hv|hv <;> rcases ht with ht|ht <;> rcases he with he|he <;>
      have h2 := path_width ht hb <;> have h3 := path_width hb ht <;>
      have h4 := path_width h1 he <;> have h5 := path_width he h0 <;>
      norm_num at h2 h3 h4 h5 <;> linarith only [h2,h3,h4,h5,hlt,hu,hv]
  rcases he with he|he
  · exact ha0 (by linarith only [only_vertex hb he])
  exact ha1 (by linarith only [only_vertex hb he])

end
end EpsNets3D.Transversals.Staircase
