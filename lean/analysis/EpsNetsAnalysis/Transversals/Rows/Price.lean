module

public import EpsNetsAnalysis.Transversals.Multi.Family

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def depth (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (x : X) :=
  ∑ i ∈ S, if F i x then w i else 0

def Covers (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (s : ℝ) (U : Finset I) :=
  U ⊆ S ∧ ∀ x,s ≤ depth S F w x → ∃ i ∈ U,F i x

def price (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (s : ℝ) :=
  sInf {n | ∃ U,Covers S F w s U ∧ U.card=n}

def bill (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (a : ℝ) (n : ℕ) :=
  ∑ r ∈ Icc 1 n,(price S F w (a*r):ℝ)

/-- 使用任意步长和任意有限截断，可以直接在递归中缩放门槛。 -/
def Bound (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (c : ℝ) :=
  ∀ a : ℝ,0 < a → ∀ n,a*bill S F w a n ≤ c

theorem depth_filter (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (x : X) :
    depth S F w x = ∑ i ∈ S.filter (fun i => F i x), w i := by
  simp only [depth,sum_filter]

theorem depth_nonneg (h : ∀ i ∈ S,0 ≤ w i) (F : I → X → Prop) (x : X) :
    0 ≤ depth S F w x :=
  sum_nonneg fun i m => ite_nonneg (h i m) le_rfl

theorem meet (h : 0 < s) {x : X} (e : s ≤ depth S F w x) : ∃ i ∈ S,F i x := by
  by_contra! g
  have r : depth S F w x = 0 := sum_eq_zero fun i m => ite_eq_right (g i m)
  exact (h.trans_le e).ne r.symm

theorem all (h : 0 < s) (S : Finset I) (F : I → X → Prop) (w : I → ℝ) :
    Covers S F w s S :=
  ⟨Subset.refl _,fun _ => meet h⟩

theorem attain (h : 0 < s) (S : Finset I) (F : I → X → Prop) (w : I → ℝ) :
    ∃ U,Covers S F w s U ∧ U.card=price S F w s :=
  Nat.sInf_mem (show {n | ∃ U,Covers S F w s U ∧ U.card=n}.Nonempty from ⟨_,_,all h S F w,rfl⟩)

theorem Covers.le (h : Covers S F w s U) : price S F w s ≤ U.card :=
  Nat.sInf_le (show U.card ∈ {n | ∃ U,Covers S F w s U ∧ U.card=n} from ⟨_,h,rfl⟩)

theorem Bound.mono (h : Bound S F w c) (v : c ≤ t) : Bound S F w t :=
  fun _ g n => (h _ g n).trans v

theorem bill_nonneg (S : Finset I) (F : I → X → Prop) (w : I → ℝ) (a : ℝ) (n : ℕ) :
    0 ≤ bill S F w a n := sum_nonneg fun _ _ => Nat.cast_nonneg _

theorem Bound.scale (h : Bound S F w c) (z : 0 < a) (b0 : 0 < b) (n : ℕ) :
    a*bill S F w (a*b) n ≤ c/b := by
  rw [le_div_iff₀ b0,mul_right_comm]
  exact h _ (mul_pos z b0) n


end
end EpsNets3D.Transversals.Rows
