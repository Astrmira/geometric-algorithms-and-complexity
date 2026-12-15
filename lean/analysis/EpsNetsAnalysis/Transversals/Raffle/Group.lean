module

public import EpsNetsAnalysis.Transversals.Raffle.Tree

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


open Ordered

omit [Fintype I] in
theorem of_representatives (R : Finset (Finset I)) (v : ∀ S ∈ R,S.card=k*n ∧ S ⊆ X)
    (m : ∀ S ∈ H,∃ Y ∈ R,n ≤ (S ∩ Y).card) (a : 0 < n)
    (b : R.card*n ≤ p*T.card) (e : 0 < w) (c : w ≤ n)
    (r : p*weight w n ≤ t) : Covers X H k w (t*T.card/w) := by
  let q := fun S : Finset I => (S,n)
  refine ⟨R.image q,?_,?_,?_⟩
  · intro i g
    obtain ⟨S,u,rfl⟩ := mem_image.mp g
    exact ⟨a,v S u⟩
  · rw [sum_image (show Set.InjOn q (R : Set (Finset I)) from fun _ _ _ _ h => congrArg Prod.fst h)]
    change (∑ _ ∈ R,weight w n) ≤ _
    rw [sum_const,nsmul_eq_mul,le_div_iff₀ e]
    have h : (R.card:ℝ)*w ≤ p*(T.card:ℝ) :=
      (mul_le_mul_of_nonneg_left c (Nat.cast_nonneg _)).trans (by exact_mod_cast b)
    rw [mul_right_comm]
    apply (mul_le_mul_of_nonneg_right h (exp_pos _).le).trans
    rw [mul_right_comm]
    exact mul_le_mul_of_nonneg_right r (Nat.cast_nonneg _)
  intro S u
  obtain ⟨Y,z,f⟩ := m S u
  exact ⟨q Y,mem_image_of_mem _ z,f⟩

theorem discount (h : 1 ≤ p) (e : 0 < w) (l : w*(log p+u) ≤ n) :
    p*weight w n ≤ exp (-u) := by
  have y : (0:ℝ) < p := by positivity
  rw [weight,←exp_log y,←exp_add,exp_le_exp,neg_div]
  linarith only [(le_div_iff₀' e).mpr l]

theorem group [DecidableEq J] [LinearOrder κ] {f : I → κ} {E : J → Finset I}
    (h : Raffle.Tree f E F G A T s) (v : T.card ≤ 2^p) (e : 1 ≤ w) (c : 0 ≤ u)
    (t : T ⊆ X) (y : ∀ i ∈ A,
      (4:ℝ)^(s+3)*(w*(2+log (price (s+2) p)+u)) ≤ (F i).card) :
    Covers X (A.image G) (4^(s+3)) w (exp (-u)*T.card/w) := by
  let q := price (s+2) p
  let n := ⌈w*(1+log q+u)⌉₊
  have p1 : 1 ≤ q := Nat.le_trans (by decide : 1 ≤ 4) (price_pos ..)
  have k : 0 ≤ log q := log_nonneg (by exact_mod_cast p1)
  have a : 0 < w := by linarith
  have b : w*(1+log q+u) ≤ n := Nat.le_ceil _
  have z : w ≤ n := (le_mul_of_one_le_right a.le (by linarith : 1 ≤ 1+log q+u)).trans b
  have m : 0 < n := Nat.cast_pos.mp (a.trans_le z)
  have l : (n:ℝ) ≤ w*(2+log q+u) := by
    have r : (n:ℝ) < w*(1+log q+u)+1 := Nat.ceil_lt_add_one (by positivity)
    linarith
  have big (i) (g : i ∈ A) : 4^(s+3)*n ≤ (F i).card := by
    exact_mod_cast (mul_le_mul_of_nonneg_left l
      (show (0:ℝ) ≤ 4^(s+3) by positivity)).trans (y i g)
  obtain ⟨R,C,d,r⟩ := h.bound m v big
  refine of_representatives R (fun S g => ⟨(d S g).1,(d S g).2.trans t⟩)
    ?_ m C a z (discount p1 a (by linarith))
  intro S g
  obtain ⟨i,j,rfl⟩ := mem_image.mp g
  exact r i j

end
end EpsNets3D.Transversals.Raffle
