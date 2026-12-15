module

public import EpsNetsAnalysis.Transversals.Slice.Code
public import EpsNetsAnalysis.Transversals.Slice.Assemble
public import EpsNetsAnalysis.Transversals.Grid.Joint

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Precision Shallow Real
variable {I J α ρ : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b : ℕ} {t : ℝ} {R : ρ → α → Prop} {f g : I → ℝ} {P : Finset α}


def constant := 640 + Ordered.factor 32 1442 1806

theorem universal : 640 ≤ constant := by
  have a := Ordered.factor_ge 32 (by decide : 1 ≤ 1442) 1806
  have t : 0 ≤ (1806:ℝ)*4^(32+1:ℕ) := by positivity
  exact le_add_of_nonneg_right (t.trans (by exact_mod_cast a))

def FewInputs (b : ℕ) (I ρ : Type) [Fintype I] :=
  Fintype.card I ≤ 2^(16*b) ∨ ∃ F : ρ → Code, (∀ q,paid b (F q)) ∧ Function.Injective F

omit [DecidableEq I] [DecidableEq J] in
theorem FewInputs.size (a : FewInputs b I ρ) (h : 1 ≤ b) {q : J → ρ} (v : Function.Injective q) :
    Fintype.card I ≤ 2^(16*b) ∨ Fintype.card J ≤ 2^(16*b) := by
  rcases a with m|⟨F,p,u⟩
  · exact Or.inl m
  exact Or.inr (card_code h (F ∘ q) (fun i => p (q i)) (u.comp v))

omit [Fintype J] [DecidableEq J] in
theorem strict_all (v : Lifted R 4) (x : I → α) {G : J → Finset I} (q : J → ρ)
    (m : ∀ j i,i ∈ G j ↔ R (q j) (x i)) :
    ∃ A : I → Test 4,∀ j,Strict A (G j) := by
  obtain ⟨A,c,k,u⟩ := v
  refine ⟨A ∘ x,fun j => ?_⟩
  have p : Trace (A ∘ x) (G j) := by
    obtain ⟨w,d,v⟩ := u (q j)
    exact ⟨w,d,fun i => (m j i).trans (v (x i))⟩
  exact p.strict c (fun i => k (x i))

variable [Nonempty I]

theorem reduced (h : 1 ≤ b) (T : 1 ≤ t) (v : Lifted R 4) (x : I → α)
    (p : ∀ q, ∃ A,Regular b A f g ∧ ∀ i,R q (x i) ↔ A.hit (f i) (g i))
    (a : FewInputs b I ρ) (G : J → Finset I) {q : J → ρ}
    (u : Function.Injective q) (m : ∀ j i,i ∈ G j ↔ R (q j) (x i))
    (l : ∀ j,(Fintype.card I:ℝ) ≤ (G j).card*t) :
    ∃ V : Finset I, (V.card:ℝ) ≤ constant*(t*(1+log b)) ∧ ∀ j, ∃ i ∈ V,i ∈ G j := by
  have nz (j) : (G j).Nonempty := by
    by_contra! e
    have g := l j
    rw [e,card_empty,Nat.cast_zero,zero_mul] at g
    exact g.not_gt (by positivity)
  have reg (j) : ∃ A,Regular b A f g ∧ ∀ i,i ∈ G j ↔ A.hit (f i) (g i) := by
    obtain ⟨A,w,z⟩ := p (q j)
    exact ⟨A,w,fun i => (m j i).trans (z i)⟩
  obtain ⟨A,w⟩ := strict_all v x q m
  obtain ⟨F,tag,s,c,y⟩ := assemble h f g reg nz
  have room (j) : (Fintype.card I:ℝ) ≤ ((1806:ℕ):ℝ)*(F j).card*t :=
    (l j).trans (mul_le_mul_of_nonneg_right (by exact_mod_cast c j) (by linarith))
  obtain ⟨V,r,z⟩ := y.complete (by decide) h (by decide : 1 ≤ 1806) (a.size h u) w s T room
  have a' := log_nonneg (by exact_mod_cast h : (1:ℝ) ≤ b)
  exact ⟨V,r.trans (mul_le_mul_of_nonneg_right (le_add_of_nonneg_left (by norm_num : (0:ℝ) ≤ 640))
      (mul_nonneg (by linarith) (by linarith))),z⟩


end
end EpsNets3D.Transversals.Slice
