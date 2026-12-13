module

public import EpsNetsAnalysis.Transversals.Parity.Local

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}
variable {K : Finset I} {b u : E → Bit} {x : I → Bit} {z : E → ℝ}
variable {k r T : ℕ} {cuts : Bool}

def radius (s T r : ℕ) : ℝ := 2 / (s:ℝ) + (r:ℝ) / T

structure Setup (H : Hyper I E) (s R T : ℕ) (cuts : Bool) : Prop where
  expansion : Expands H s
  pos : 0 < s
  threshold : 0 < T
  space : 10*R ≤ s
  size : cuts = true → 2 ≤ s
  reserve : cuts = true → 2*(5*R+R*(T-1)) ≤ s

def zeros [Fintype E] (F : Finset E) (z : E → ℝ) :=
  univ.filter fun e => e ∉ F ∧ z e = 0

structure State [Fintype E] (H : Hyper I E) (b : E → Bit) (s T : ℕ) (cuts : Bool)
    (k r : ℕ) (A : Finset I) (F : Finset E) (x : I → Bit) (z : E → ℝ) : Prop where
  seeds : A.card ≤ k
  closed : Maximal H s A F
  fixed : ∀ e ∈ F, z e = val (code H b x e)
  box : Box z
  interval : ∀ e, ¬Pin (z e) → radius s T r ≤ z e ∧ z e ≤ 1-radius s T r
  count : cuts = true → (zeros F z).card ≤ k*(T-1)
  exact : cuts = false → ∀ e, z e = 0

theorem radius_pos (hs : 0 < s) (T r : ℕ) : 0 < radius s T r := by
  unfold radius
  positivity

theorem radius_step (s T r : ℕ) :
    radius s T (r+1) = radius s T r + 1/(T:ℝ) := by
  unfold radius
  rw [Nat.cast_succ,add_div,add_assoc]

theorem radius_mono (s T r : ℕ) : radius s T r ≤ radius s T (r+1) := by
  rw [radius_step];exact le_add_of_nonneg_right (by positivity)

theorem paint_box (J : Finset I) (x : I → Bit) : Box (paint J x) := by
  intro i
  unfold paint
  split
  · exact ⟨val_nonneg _,val_le _⟩
  · norm_num

variable [Fintype E]

theorem State.small (st : State H b s T cuts k r A F x z) (q : Setup H s R T cuts)
    (kr : k ≤ R) : F.card ≤ 5*R :=
  (st.closed.small q.expansion).trans (Nat.mul_le_mul_left _ (st.seeds.trans kr))

theorem State.pin_internal (st : State H b s T cuts k r A F x z) {e} (he : e ∈ F) :
    Pin (z e) := by rw [st.fixed _ he];exact pin_val _

theorem State.idle (st : State H b s T cuts k (r+1) A F x z) :
    State H b s T cuts (k+1) r A F x z := by
  refine ⟨st.seeds.trans (Nat.le_succ _),st.closed,st.fixed,st.box,?_,?_,st.exact⟩
  · intro e ne
    obtain ⟨a,c⟩ := st.interval e ne
    exact ⟨(radius_mono _ _ _).trans a,c.trans (sub_le_sub_left (radius_mono _ _ _) _)⟩
  · intro h
    exact (st.count h).trans (Nat.mul_le_mul_right _ (Nat.le_succ _))

theorem State.satisfies [Fintype I] (st : State H b s T cuts R 0 A F x z)
    (q : Setup H s R T cuts) : (paint (region H A F) x,z) ∈ base H b cuts := by
  have cap := st.small q le_rfl
  have space := q.space
  have hs := q.pos
  have spare : F.card < s := by omega
  refine ⟨paint_box _ _,st.box,?_,?_⟩
  · intro e
    by_cases he : e ∈ F
    · exact local_fixed (row_in _ _ he) (st.fixed _ he)
    exact local_free (st.closed.outside spare he) st.box
  intro cut W odd
  have rich := odd.large q.expansion
  let Y := W \ (F ∪ zeros F z)
  have min (e : E) (he : e ∈ Y) : 2/(s:ℝ) ≤ z e := by
    obtain ⟨_,v⟩ := mem_sdiff.mp he
    have n : e ∉ F := fun h => v (mem_union_left _ h)
    have ne : z e ≠ 0 := fun h => v (mem_union_right _ (mem_filter.mpr ⟨mem_univ _,n,h⟩))
    have r0 : radius s T 0 = 2/(s:ℝ) := by simp [radius]
    by_cases p : Pin (z e)
    · rw [Or.resolve_left p ne]
      rw [div_le_iff₀ (by positivity : (0:ℝ) < s),one_mul]
      exact_mod_cast q.size cut
    rw [← r0];exact (st.interval e p).1
  have size : W.card ≤ Y.card + (F.card + (zeros F z).card) := by
    apply le_trans (card_le_card (show W ⊆ Y ∪ (F ∪ zeros F z) from fun i hi =>
      mem_union.mpr (or_iff_not_imp_right.mpr fun e => mem_sdiff.mpr ⟨hi,e⟩)))
    exact (card_union_le _ _).trans (Nat.add_le_add_left (card_union_le _ _) _)
  have pin := st.count cut
  have room := q.reserve cut
  have plenty : s ≤ 2*Y.card := by omega
  have mass : 1 ≤ ∑ _ ∈ Y, 2/(s:ℝ) := by
    rw [sum_const,nsmul_eq_mul,← mul_div_assoc,le_div_iff₀ (by positivity : (0:ℝ) < s),one_mul,mul_comm]
    exact_mod_cast plenty
  exact (mass.trans (sum_le_sum min)).trans
    (sum_le_sum_of_subset_of_nonneg sdiff_subset fun e _ _ => (st.box e).1)

end
end EpsNets3D.Transversals.Parity
