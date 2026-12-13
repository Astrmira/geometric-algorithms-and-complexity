module

public import EpsNetsAnalysis.Transversals.Parity.Small

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}
variable {k r T : ℕ} {cuts : Bool}

variable [Fintype E] {γ : E → ℤ}

def shift (γ : E → ℤ) (z : E → ℝ) (T : ℕ) (e : E) :=
  if e ∈ active γ z then (if 0 < γ e then 1/(T:ℝ) else -(1/(T:ℝ))) else 0

def SmallMove (z u : E → ℝ) (T : ℕ) :=
  (∀ e, Pin (z e) → u e = 0) ∧ ∀ e, -(1/(T:ℝ)) ≤ u e ∧ u e ≤ 1/(T:ℝ)

omit [Fintype E] in
theorem SmallMove.neg {u : E → ℝ} (h : SmallMove z u T) : SmallMove z (-u) T := by
  refine ⟨fun e t => by simp [h.1 e t],?_⟩
  intro e
  have a := h.2 e
  rw [Pi.neg_apply];constructor <;> linarith

theorem shift_move (γ : E → ℤ) (z : E → ℝ) (T : ℕ) : SmallMove z (shift γ z T) T := by
  constructor
  · intro e h
    exact ite_eq_right (show e ∉ active γ z from fun a => (mem_filter.mp a).2.2 h)
  · intro e
    have hn : (0:ℝ) ≤ 1/T := by positivity
    unfold shift
    split_ifs <;> constructor <;> linarith

theorem shift_value (ht : 0 < T) (large : T ≤ (active γ z).card) :
    1 ≤ dot γ (shift γ z T) := by
  have h : (0:ℝ) < T := by exact_mod_cast ht
  have each (e) (a : e ∈ active γ z) : 1/(T:ℝ) ≤ γ e * shift γ z T e := by
    have n := (mem_filter.mp a).2.1
    rw [shift,ite_eq_left a]
    split
    next pos =>
      have ge : 1 ≤ (γ e:ℝ) := by exact_mod_cast (show 1 ≤ γ e by omega)
      exact le_mul_of_one_le_left (by positivity) ge
    next neg =>
      have ge : 1 ≤ -(γ e:ℝ) := by exact_mod_cast (show 1 ≤ -γ e by omega)
      rw [mul_neg,← neg_mul]
      exact le_mul_of_one_le_left (by positivity) ge
  have low : 1 ≤ ∑ _ ∈ active γ z, (1:ℝ)/T := by
    rw [sum_const,nsmul_eq_mul,← mul_div_assoc,mul_one,one_le_div h]
    exact_mod_cast large
  exact (low.trans (sum_le_sum each)).trans_eq
    (sum_subset (subset_univ _) fun i _ n => by rw [shift,ite_eq_right n,mul_zero])

theorem State.move (st : State H b s T cuts k (r+1) A F x z) (hs : 0 < s)
    {u : E → ℝ} (hu : SmallMove z u T) :
    State H b s T cuts (k+1) r A F x (z + u) := by
  have keep (e) (h : Pin (z e)) : (z+u) e = z e := by rw [Pi.add_apply,hu.1 _ h,add_zero]
  have lim (e) (h : ¬Pin (z e)) : radius s T r ≤ (z+u) e ∧ (z+u) e ≤ 1-radius s T r := by
    have a := st.interval e h
    have b := hu.2 e
    rw [radius_step] at a
    rw [Pi.add_apply]
    constructor <;> linarith
  have hp := radius_pos hs T r
  refine ⟨st.idle.seeds,st.closed,fun e he =>
    (keep e (st.pin_internal he)).trans (st.fixed e he),?_,?_,?_,?_⟩
  · intro e
    by_cases h : Pin (z e)
    · rw [keep _ h];exact st.box e
    have a := lim e h
    constructor <;> linarith
  · intro e h
    exact lim e (fun p => h (by rw [keep _ p];exact p))
  · intro cut
    apply le_trans _ (st.idle.count cut)
    apply card_le_card
    intro e he
    obtain ⟨a,b,c⟩ := mem_filter.mp he
    by_cases h : Pin (z e)
    · exact mem_filter.mpr ⟨a,b,(keep e h).symm.trans c⟩
    exact (hp.not_ge ((lim e h).1.trans c.le)).elim
  intro cut e
  have h := st.exact cut e
  exact (keep _ (Or.inl h)).trans h

variable [Fintype I]

theorem State.large_branch (st : State H b s T cuts k (r+1) A F x z)
    (q : Setup H s R T cuts) {C : Set (Space I E)}
    (prev : ∀ y, State H b s T cuts (k+1) r A F x y →
      (paint (region H A F) x,y) ∈ C)
    (π : I → ℤ) (d : ℤ) (large : T ≤ (active γ z).card) :
    (paint (region H A F) x,z) ∈ branch C π γ d := by
  let p := paint (region H A F) x
  by_cases a : side π γ d (p,z)
  · exact subset_convexHull ℝ _ ⟨prev z st.idle,a⟩
  unfold side at a
  push Not at a
  let u := shift γ z T
  have h : 1 ≤ dot γ u := shift_value q.threshold large
  have plus : form π γ (p,z+u) = form π γ (p,z) + dot γ u := by
    simp only [form,dot,Pi.add_apply,mul_add,sum_add_distrib,add_assoc]
  have minus : form π γ (p,z+ -u) = form π γ (p,z) - dot γ u := by
    simp only [form,dot,Pi.add_apply,Pi.neg_apply,mul_add,mul_neg,sum_add_distrib,sum_neg_distrib]
    ring
  have e : (p,z+u) ∈ branch C π γ d :=
    subset_convexHull ℝ _ ⟨prev _ (st.move q.pos (shift_move γ z T)),Or.inr (by linarith)⟩
  have f : (p,z+ -u) ∈ branch C π γ d :=
    subset_convexHull ℝ _ ⟨prev _ (st.move q.pos (shift_move γ z T).neg),Or.inl (by linarith)⟩
  have cv : Convex ℝ (branch C π γ d) := convex_convexHull _ _
  have r := cv e f (show (0:ℝ) ≤ 1/2 by norm_num) (show (0:ℝ) ≤ 1/2 by norm_num) (by norm_num)
  change (p,z) ∈ _
  convert r using 1
  apply Prod.ext
  · funext i
    change p i = (1/2)*p i + (1/2)*p i
    ring
  funext i
  change z i = (1/2)*(z i+u i) + (1/2)*(z i+ -u i)
  ring

end
end EpsNets3D.Transversals.Parity
