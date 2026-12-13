module

public import EpsNetsAnalysis.Transversals.Tiers.Mass
public import EpsNetsAnalysis.Transversals.Moments.Sparse

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

abbrev Seed (I : Type) := I ⊕ Unit

def active (T : Target I r) : Seed I → Site I r
  | .inl i => .inl i
  | .inr _ => .inr T

omit [Fintype I] in
theorem injective (T : Target I r) : Function.Injective (active T) := by
  rintro (i|i) (j|j) <;> simp [active]

theorem many (d : k+r=Fintype.card I+1) (o : 1 ≤ r) (z : T.val.card=r)
    (j : Site I r) : k ≤ (univ.filter fun i => Table I r (active T i) j).card := by
  apply (Nat.cast_le (α:=ℝ)).mp
  rw [←load_one,load,sum_filter,Fintype.sum_sum_type]
  rcases j with i|A
  · simp [active,Table]
    omega
  have u : (∑ i : I, if i ∉ A.val then (1:ℝ) else 0) = A.valᶜ.card := by
    rw [←sum_filter]
    have l : univ.filter (fun i => i ∉ A.val) = A.valᶜ := by ext;simp
    rw [l,sum_const,nsmul_eq_mul,mul_one]
  have v : (∑ i : I, if Table I r (active T (.inl i)) (.inr A) then (1:ℝ) else 0) = A.valᶜ.card := by
    refine Eq.trans ?_ u
    apply sum_congr rfl
    intro i _
    by_cases h : i ∈ A.val <;> simp [active,Table,h]
  rw [v,card_compl,Fintype.sum_unique]
  by_cases w : r = A.val.card
  · rw [ite_eq_left (show Table I r (active T (.inr ())) (.inr A) from z.trans w)]
    norm_cast
    have := A.property
    omega
  rw [ite_eq_right (show ¬ Table I r (active T (.inr ())) (.inr A) from fun s => w (z.symm.trans s))]
  have g := A.property
  norm_cast;omega

theorem has_top (o : 1 ≤ r) (c : r ≤ Fintype.card I) : ∃ T : Target I r, T.val.card=r := by
  obtain ⟨S,_,h⟩ := exists_subset_card_eq (show r ≤ (univ:Finset I).card by rwa [card_univ])
  exact ⟨⟨S,o.trans h.ge,h.le⟩,h⟩

theorem lp_upper (o : 1 ≤ r) (c : r < Fintype.card I) (d : k+r=Fintype.card I+1) :
    lp (Table I r) ≤ ((Fintype.card I:ℝ)+1)/k := by
  obtain ⟨T,z⟩ := has_top o c.le
  have l : (1:ℝ) ≤ k := by exact_mod_cast (show 1 ≤ k by omega)
  have t : (0:ℝ) < k := by linarith
  have f : Feasible (fun i => Table I r (active T i)) (fun _ => 1/(k:ℝ)) := by
    refine ⟨fun _ => by positivity,fun _ => (div_le_one t).mpr l,?_⟩
    intro j
    rw [load,sum_const,nsmul_eq_mul,mul_one_div,le_div_iff₀ t,one_mul]
    exact_mod_cast many d o z j
  refine (fill_feasible (injective T) f).lp_le.trans_eq ?_
  rw [fill_sum (injective T),sum_const,card_univ,nsmul_eq_mul,mul_one_div]
  simp [Seed]

theorem sdp_upper (o : 1 ≤ r) (c : r < Fintype.card I) (d : k+r=Fintype.card I+1)
    (l : (Fintype.card I:ℝ)+1 ≤ crossing k) :
    ∃ w Y, SA (Table I r) w Y ∧ PSD w Y ∧
      ∑ i,w i = k*((Fintype.card I:ℝ)+1)/crossing k := by
  obtain ⟨T,z⟩ := has_top o c.le
  have a : (2:ℝ) ≤ k := by exact_mod_cast (show 2 ≤ k by omega)
  have b : (k:ℝ) < Fintype.card I+1 := by exact_mod_cast (show k < Fintype.card I+1 by omega)
  have h := bounds_match a b
  have g := construct a le_rfl h.1
  have y := homogeneous (many d o z) g
  have f : (Fintype.card (Seed I):ℝ) = Fintype.card I+1 := by simp [Seed]
  have v : PSD (I:=Seed I) (fun _ => (k:ℝ)/crossing k) (iso ((k:ℝ)/crossing k) (partner k ((k:ℝ)/crossing k))) := by
    apply iso_psd g.upper
    rw [f]
    apply variance_bound a _ h.1
    rw [←mul_div_assoc,mul_comm]
    exact h.2.2.mp l
  refine ⟨_,_,embed_sa (injective T) y,embed_psd (injective T) v,?_⟩
  rw [fill_sum (injective T),sum_const,card_univ,nsmul_eq_mul,f,←mul_div_assoc,mul_comm]

end
end EpsNets3D.Transversals.Tier
