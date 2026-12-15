module

public import EpsNetsAnalysis.Transversals.Lattice.Chart

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

/-- 两种交替标记各提供一个下界。c 已计入片内的指定边，不含两条外端边。 -/
structure Alternating (n : ℕ) (a b c : ℝ) : Prop where
  odd : (↑((n+1)/2 : ℕ) : ℝ) ≤ c + a + if n % 2 = 1 then b else 0
  even : (↑(n/2 : ℕ) : ℝ) ≤ c + if n % 2 = 0 then b else 0

namespace Alternating

variable {n m : ℕ} {x y z p q : ℝ}

theorem ordinary (hn : 0 ≤ p) (hr : 1 ≤ p + x + y) : Alternating 1 x y p := by
  constructor <;> norm_num <;> assumption

theorem pair (c : ℕ) (a : (c : ℝ) ≤ p + x) (b : (c : ℝ) ≤ p + y) :
    Alternating (2*c) x y p := by
  have f : (2*c+1)/2=c := by omega
  have g : (2*c)/2=c := by omega
  have t : (2*c)%2=0 := by omega
  constructor <;> simp [f,g,t] <;> assumption

/-- 原始列按端口、内部列、外部非端口分价。两个端口以相同的内部代价读出。 -/
theorem core {D : Chart} (cert : D.check = true) (w : ℕ → ℝ)
    (pos : ∀ j, 0 ≤ w j) (hit : D.covers w) {i j : ℕ}
    (hi : i ∈ D.ports) (hj : j ∈ D.ports) :
    Alternating (2*D.base) (w i) (w j) (D.charge w) :=
  pair _ (Chart.lower cert w pos hit hi) (Chart.lower cert w pos hit hj)

/-- 拼接处变量 z 只付一次。左段为奇数时，右段须交换两种标记。 -/
theorem join (a : Alternating n x z p) (b : Alternating m z y q) :
    Alternating (n+m) x y (p+z+q) := by
  obtain ⟨a1,a0⟩ := a
  obtain ⟨b1,b0⟩ := b
  rcases (show n%2=0 ∨ n%2=1 by omega) with hn|hn
  · have o : (n+m+1)/2 = n/2+(m+1)/2 := by omega
    have e : (n+m)/2 = n/2+m/2 := by omega
    have n' : (n+1)/2=n/2 := by omega
    have pm : (n+m)%2=m%2 := by omega
    constructor <;> simp only [o,e,pm,Nat.cast_add]
    all_goals
      simp [hn,n'] at a1 a0
      linarith
  · have o : (n+m+1)/2 = (n+1)/2+m/2 := by omega
    have e : (n+m)/2 = n/2+(m+1)/2 := by omega
    have pm : (n+m)%2=1 ↔ m%2=0 := by omega
    have qm : (n+m)%2=0 ↔ m%2=1 := by omega
    constructor <;> simp only [o,e,pm,qm,Nat.cast_add]
    all_goals
      simp [hn] at a1 a0
      linarith

theorem odd_wire {k : ℕ} (a : Alternating (2*k+1) x y p) :
    (k:ℝ) + 1 + max 0 (x+y-1) ≤ x+p+y := by
  have u : (2*k+1+1)/2=k+1 := by omega
  have v : (2*k+1)/2=k := by omega
  have t : (2*k+1)%2=1 := by omega
  obtain ⟨a1,a0⟩ := a
  simp only [u,v,t,Nat.cast_add,Nat.cast_one,ite_true,one_ne_zero,ite_false] at a1 a0
  rcases le_total 0 (x+y-1) with h|h
  · rw [max_eq_right h]; linarith
  · rw [max_eq_left h]; linarith

/-- 在一段长度 D 的直线中插入 B，新增三十四个形式位置并减少三十三个普通位置。 -/
theorem shift (D r s t : ℕ) (l : 800 + r + 50 ≤ t)
    (h : t + 800 + s + 50 ≤ D) (align : (t-r-800)%50=0) :
    ((t-r-800)/50-1)+((D-t-800-s)/50-1)+2*17 = (D-r-s)/50-1+1 := by
  omega

end Alternating

end
end EpsNets3D.Transversals.Lattice
