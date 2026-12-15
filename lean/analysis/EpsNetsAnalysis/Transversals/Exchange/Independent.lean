module

public import EpsNetsAnalysis.Transversals.Switch.Guarantee
public import EpsNetsAnalysis.Transversals.FiniteLaw.Events

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

variable {A B C Ω : Type} [Fintype A] [DecidableEq A] [Fintype Ω]

def Depends (U : Finset A) (f : (A → Bool) → C) :=
  ∀ x y, (∀ i ∈ U, x i = y i) → f x = f y

def swap (U : Finset A) : ((A → Bool) × (A → Bool)) ≃ ((A → Bool) × (A → Bool)) where
  toFun z := (fun i => if i ∈ U then z.2 i else z.1 i, fun i => if i ∈ U then z.1 i else z.2 i)
  invFun z := (fun i => if i ∈ U then z.2 i else z.1 i, fun i => if i ∈ U then z.1 i else z.2 i)
  left_inv := by intro z;ext i;all_goals by_cases h : i ∈ U <;> simp [h]
  right_inv := by intro z;ext i;all_goals by_cases h : i ∈ U <;> simp [h]

variable {U V : Finset A} {f g : (A → Bool) → ℝ} (P : A → Law Bool)

theorem two_sets (a : Depends U f) (b : Depends V g) (d : Disjoint U V) :
    (product P).avg (fun x => f x * g x) = (product P).avg f * (product P).avg g := by
  let Q := product P
  have w : (Q.both Q).avg (fun z => f z.2 * g z.1) = Q.avg f * Q.avg g := by
    rw [Law.both_avg]
    simp only [Law.avg_right,Law.avg_mul]
  rw [←w,←Law.avg_fst (product P) Q]
  apply Fintype.sum_equiv (swap U)
  intro z
  have p : f ((swap U z).2) = f z.1 := by
    exact a _ _ (fun i u => by simp [swap,u])
  have r : g ((swap U z).1) = g z.1 := by
    exact b _ _ (fun i u => by simp [swap,disjoint_right.mp d u])
  have y : (Q.both Q).mass z = (Q.both Q).mass (swap U z) := by
    simp only [Law.both,Q,product,←prod_mul_distrib]
    apply prod_congr rfl
    intro i _
    by_cases h : i ∈ U <;> simp [swap,h,mul_comm]
  dsimp only
  rw [p,r]
  exact congrArg (· * (f z.1 * g z.1)) y

theorem separate (I : Finset B) (s : B → Finset A) (h : B → (A → Bool) → ℝ)
    (d : Pairwise fun i j => Disjoint (s i) (s j)) (a : ∀ i,Depends (s i) (h i)) :
    (product P).avg (fun x => ∏ i ∈ I, h i x) = ∏ i ∈ I, (product P).avg (h i) := by
  induction I using Finset.induction_on with
  | empty => simp
  | @insert i I v ih =>
    have e : Disjoint (s i) (I.biUnion s) := by
      apply disjoint_left.mpr
      intro u h g
      obtain ⟨j,l,z⟩ := mem_biUnion.mp g
      exact disjoint_left.mp (d (by rintro rfl;contradiction : i ≠ j)) h z
    have b : Depends (I.biUnion s) (fun x => ∏ i ∈ I,h i x) :=
      fun x y p => prod_congr rfl (fun j u => a j _ _ fun i r =>
        p i (mem_biUnion.mpr ⟨j,u,r⟩))
    simp_rw [prod_insert v]
    rw [two_sets P (a i) b e,ih]

theorem pr_union (Q : Law Ω) (I : Finset B) (G : B → Ω → Prop) :
    Q.pr (fun x => ∃ i ∈ I,G i x) ≤ ∑ i ∈ I,Q.pr (G i) := by
  unfold Law.pr
  rw [←Law.avg_sum]
  apply Law.avg_le
  intro x
  have r (i : B) (_ : i ∈ I) : (0:ℝ) ≤ if G i x then 1 else 0 := by split <;> norm_num
  split
  next v =>
    obtain ⟨i,u,p⟩ := v
    exact (ite_eq_left p : (if G i x then (1:ℝ) else 0)=1).symm.le.trans
      (single_le_sum r u)
  exact sum_nonneg r

end
end EpsNets3D.Transversals.Exchange
