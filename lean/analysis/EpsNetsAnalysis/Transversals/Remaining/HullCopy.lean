module

public import EpsNetsAnalysis.Transversals.Remaining.HullPush

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

abbrev Copies (I : Type) (n : ℕ) := I × Fin (n+1)

variable [Fintype I]

def divided (p : Law I) (n : ℕ) : Law (Copies I n) where
  mass x := p.mass x.1 / ((n:ℝ)+1)
  nonneg x := div_nonneg (p.nonneg _) (by positivity)
  total := by
    rw [Fintype.sum_prod_type]
    have d (i : I) : (∑ _ : Fin (n+1),p.mass i/((n:ℝ)+1)) = p.mass i := by
      rw [sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin,Nat.cast_add,Nat.cast_one]
      field_simp
    simp only [d];exact p.total

theorem divided_splits (p : Law I) (n : ℕ) : Splits Prod.fst (divided p n) p := by
  intro g
  unfold Law.avg
  rw [Fintype.sum_prod_type]
  apply sum_congr rfl
  intro i _
  simp only [divided,sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin,Nat.cast_add,Nat.cast_one]
  field_simp

theorem split_mass {A : Type} [Fintype A] {p : Law I} {d : Law A} {π : A → I}
    (l : Splits π d p) {q : ℝ} (h : Rich R p q) : Rich (liftHits R π) d q := by
  intro j
  have e := l (fun i => if R i j then 1 else 0)
  simp only [Law.avg,mul_ite,mul_one,mul_zero,← sum_filter] at e
  exact (h j).trans_eq e.symm

def fixedHeights (p : Law I) (v : I → Space 3) (m : ℕ) :=
  sample p m (fun S => ((points v S).card:ℝ))

theorem copy_price (p : Law I) (R : I → J → Prop)
    {n} (v : Copies I n → Space 3) (c : ShortColors v)
    (s : SeenBy (liftHits R Prod.fst) v) (e : Function.Injective v)
    (m : ℕ) (lo : 1 ≤ m) (hi : m ≤ 13) :
    paid R p m ≤ init m (fixedHeights (divided p n) v) (usefulMass R p) := by
  have l := divided_splits p n
  have t := c.initial s e (divided p n) m lo hi
  refine (l.paid_le R m).trans ?_
  rw [show usefulMass R p = usefulMass (liftHits R Prod.fst) (divided p n)
    from funext (fun t => (l.useful R t).symm)]
  exact t

end
end EpsNets3D.Transversals.Records
