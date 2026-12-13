module

public import EpsNetsAnalysis.Transversals.Parity.Balance

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}

def Pin (t : ℝ) := t = 0 ∨ t = 1

def Box (z : E → ℝ) := ∀ e, 0 ≤ z e ∧ z e ≤ 1

def Choice (U : Finset E) (z y : E → ℝ) :=
  (∀ e ∈ U, Pin (y e)) ∧ ∀ e ∉ U, y e = z e

theorem pin_val (p : Bit) : Pin (val p) := by
  rcases binary p with rfl|rfl <;> simp [Pin]

def readBit (t : ℝ) : Bit := if t = 1 then 1 else 0

theorem val_pin {t : ℝ} (p : Pin t) : val (readBit t) = t := by
  rcases p with rfl|rfl <;> simp [readBit]

theorem clip_pin {t : ℝ} (p : Pin t) : 0 ≤ t ∧ t ≤ 1 := by
  rcases p with rfl|rfl <;> simp

theorem Choice.box {U : Finset E} {y : E → ℝ} (c : Choice U z y) (h : Box z) : Box y := by
  intro e
  by_cases he : e ∈ U
  · exact clip_pin (c.1 _ he)
  rw [c.2 _ he];exact h e

/-- 按指定均值逐个钉住一个有限集合中的残差。 -/
theorem pin_mix (U : Finset E) (h : Box z) {a : I → ℝ}
    {C : Set (Space I E)} (cv : Convex ℝ C)
    (all : ∀ y, Choice U z y → (a,y) ∈ C) : (a,z) ∈ C := by
  induction U using Finset.induction_on generalizing z with
  | empty => exact all _ ⟨by simp,fun _ _ => rfl⟩
  | @insert e U n ih =>
    have step (t : ℝ) (p : Pin t) : (a,Function.update z e t) ∈ C := by
      have c : Choice {e} z (Function.update z e t) := by
        constructor
        · intro i hi
          rw [mem_singleton.mp hi,Function.update_self]
          exact p
        intro i hi
        exact Function.update_of_ne (fun f => hi (mem_singleton.mpr f)) _ _
      apply ih (c.box h)
      intro y cy
      apply all
      constructor
      · intro i hi
        rcases mem_insert.mp hi with rfl|m
        · rw [cy.2 i n,Function.update_self]
          exact p
        exact cy.1 _ m
      intro i hi
      rw [cy.2 i (fun a => hi (mem_insert_of_mem a))]
      exact Function.update_of_ne (fun f => hi (mem_insert.mpr (Or.inl f))) _ _
    have q := cv (step 1 (Or.inr rfl)) (step 0 (Or.inl rfl))
      (h e).1 (sub_nonneg.mpr (h e).2) (by ring)
    convert q using 1
    apply Prod.ext
    · funext i
      change a i = z e * a i + (1-z e)*a i
      ring
    funext i
    change z i = z e * Function.update z e 1 i + (1-z e)*Function.update z e 0 i
    by_cases eq : i = e
    · simp [eq]
    rw [Function.update_of_ne eq,Function.update_of_ne eq];ring

/-- 每行仅投影到该行的三个变量和本行残差，其他坐标不受此行限制。 -/
def localHull (H : Hyper I E) (b : E → Bit) (e : E) : Set (Space I E) :=
  convexHull ℝ {w | ∃ y : I → Bit, (∀ i ∈ H.row e, w.1 i = val (y i)) ∧
    w.2 e = val (code H b y e)}

def base (H : Hyper I E) (b : E → Bit) (cuts : Bool) : Set (Space I E) :=
  { w | Box w.1 ∧ Box w.2 ∧ (∀ e, w ∈ localHull H b e) ∧
    (cuts = true → ∀ F : Finset E, OddCut H b F → 1 ≤ ∑ e ∈ F, w.2 e) }

theorem local_fixed {e} (row : H.row e ⊆ J) (fix : z e = val (code H b x e)) :
    (paint J x,z) ∈ localHull H b e := by
  apply subset_convexHull
  exact ⟨x,fun i h => ite_eq_left (row h),fix⟩

theorem local_free [Fintype I] {e} (free : 2 ≤ (H.row e \ J).card) (h : Box z) :
    (paint J x,z) ∈ localHull H b e := by
  have cv : Convex ℝ (localHull H b e) := convex_convexHull _ _
  apply pin_mix {e} h cv
  intro y hy
  apply (free_one e free).mix (K := J ∪ H.row e) (b := b) (u := readBit ∘ y) subset_union_left cv
  intro v hv
  apply local_fixed subset_union_right
  rw [hv.2 _ (mem_singleton_self _)]
  exact (val_pin (hy.1 _ (mem_singleton_self _))).symm

end
end EpsNets3D.Transversals.Parity
