module

public import EpsNetsAnalysis.Transversals.Exchange.Pairs

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


def toll (Z : Zone n l) (f : Layer H n → ℝ) :=
  ∑ i ∈ region H Z.span,f i

theorem toll_pos (Z : Zone n l) {f : Layer H n → ℝ} (h : ∀ i,0 ≤ f i) :
    0 ≤ toll Z f := sum_nonneg fun _ _ => h _

theorem quiet_tangent (Z : Zone n l) {f : Layer H n → ℝ}
    (w : ∀ i,0 ≤ f i ∧ f i ≤ 1) (v : ∀ i,f i ≤ 1/2) (t : ℝ) (x : Pair H) :
    1+t-2*(∑ i ∈ beam x Z.span, f i) ≤
      exp t * (product (fun i => bern _ (w i))).pr (fun y => quiet Z y x) := by
  simp_rw [quiet_iff]
  apply le_trans _ (mul_le_mul_of_nonneg_left (clear_lb w v _) (exp_pos _).le)
  rw [←exp_add]
  linarith only [add_one_le_exp (t + -2*∑ i ∈ beam x Z.span, f i)]

theorem quiet_mass {Z : Zone n l} {f : Layer H n → ℝ} (w : ∀ i,0 ≤ f i ∧ f i ≤ 1)
    (v : ∀ i,f i ≤ 1/2) (u : 0 ≤ t) (z : toll Z f ≤ t*H^2/128)
    {U V : Finset (Fin H)} (a : H ≤ 2*U.card) (b : H ≤ 2*V.card) :
    (H:ℝ)^2/(4*exp t) ≤
      ∑ x ∈ U ×ˢ V, (product (fun i => bern _ (w i))).pr (fun y => quiet Z y x) := by
  have c : (H:ℝ)^2 ≤ 4*(U ×ˢ V).card := by
    rw [card_product,sq]
    have g := Nat.mul_le_mul a b
    exact_mod_cast (g.trans_eq (by ring))
  have g := sum_disjoint (J:=U ×ˢ V) (S:=fun x => beam x Z.span) (beams H Z.span)
    (F:=region H Z.span) (fun x i e => region_mem.mpr (beam_mem.mp e).2)
    (fun i => (w i).1)
  have e := sum_le_sum (s:=U ×ˢ V) (fun i _ => quiet_tangent Z w v t i)
  rw [sum_sub_distrib,sum_const,nsmul_eq_mul,←mul_sum,←mul_sum] at e
  rw [div_le_iff₀ (by positivity)]
  linarith only [e,g.trans z,c,mul_le_mul_of_nonneg_left c u,mul_nonneg u (sq_nonneg (H:ℝ))]

theorem quiet_fail {Z : Zone n l} {f : Layer H n → ℝ} (w : ∀ i,0 ≤ f i ∧ f i ≤ 1)
    (v : ∀ i,f i ≤ 1/2) (u : 0 ≤ t) (z : toll Z f ≤ t*H^2/128)
    (a : 256*exp t ≤ H) :
    (product (fun i => bern _ (w i))).pr (fails Z) ≤ exp (-2*((H:ℝ)^2/(128*exp t))) := by
  let bad := fun R : Sets H => fun x : Layer H n → Bool =>
    (H ≤ 2*R.1.card ∧ H ≤ 2*R.2.card) ∧ ((R.1 ×ˢ R.2).filter (quiet Z x)).card < H
  refine (pair_union (t:=H - (H:ℝ)^2/(4*exp t)/2) _ bad _ ?_ ?_).trans ?_
  · rintro x ⟨U,V,b,c,d⟩
    exact ⟨(U,V),⟨b,c⟩,d⟩
  · intro R
    apply when_true (h:=H ≤ 2*R.1.card ∧ H ≤ 2*R.2.card)
      (f:=fun x : Layer H n → Bool => ((R.1 ×ˢ R.2).filter (quiet Z x)).card < H)
      (fun _ h => h)
    rintro ⟨b,c⟩
    refine (lower_tail _ (R.1 ×ˢ R.2) (fun i => beam i Z.span) (fun i y => quiet Z y i)
      (beams H _) (quiet_dep Z) H).trans (exp_le_exp.mpr ?_)
    linarith only [quiet_mass w v u z b c]
  rw [exp_le_exp]
  field_simp
  linarith only [mul_le_mul_of_nonneg_left a (Nat.cast_nonneg (α:=ℝ) H),sq_nonneg (H:ℝ)]

end
end EpsNets3D.Transversals.Exchange
