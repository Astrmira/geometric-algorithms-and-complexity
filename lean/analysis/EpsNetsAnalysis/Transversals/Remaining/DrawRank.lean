module

public import EpsNetsAnalysis.Transversals.Remaining.DrawPlane
public import EpsNetsAnalysis.Transversals.Remaining.DrawCount

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open IntervalCheck
variable {v : I → Space 3} [DecidableEq A]

abbrev Parts (A : Type) [Fintype A] (m : ℕ) := ↥((univ : Finset A).powersetCard m)

theorem pieces (A : Type) [Fintype A] (m : ℕ) :
    Fintype.card (Parts A m) = (Fintype.card A).choose m := by
  unfold Parts
  rw [Fintype.card_coe,card_powersetCard,card_univ]

omit [DecidableEq A] in
theorem size_part {k : ℕ} (S : Parts A k) : S.val.card = k := (mem_powersetCard.mp S.property).2

def listing {k : ℕ} (S : Parts A k) : Fin k ≃ ↥S.val :=
  Fintype.equivOfCardEq (by rw [Fintype.card_fin,Fintype.card_coe,size_part])

def outside {k n : ℕ} (S : Parts A k) (m : Fintype.card A = k+n) :
    Fin n ≃ ↥(S.valᶜ:Finset A) :=
  Fintype.equivOfCardEq (by rw [Fintype.card_fin,Fintype.card_coe,card_compl,size_part,m];omega)

def sides (b : Selector v) (T : Parts A 3) (x : A → I) (r : ℕ) :=
  let y := fun i => x ((listing T) i).val
  let z := fun i : (T.valᶜ:Finset A) => x i.val
  flag ((positives (b.up y) z).card = r) +
  flag ((positives (fun i => ¬ b.up y i) z).card = r)

def facets (b : Selector v) (x : A → I) (r : ℕ) :=
  ∑ T : Parts A 3, sides b T x r

def testPair (m r : ℕ) (u : ℝ) := basis (m-3) r u + basis (m-3) r (1-u)

def halfmass (p : Law I) (b : Selector v) (x : Fin 3 → I) := smaller p (b.up x)

theorem count_pair (p : Law I) (P : I → Prop) (B : Type) [Fintype B] [DecidableEq B]
    (m r : ℕ) (h : Fintype.card B = m-3) :
    (iid p B).avg (fun z => flag ((positives P z).card = r) +
      flag ((positives (fun i => ¬ P i) z).card = r)) = testPair m r (smaller p P).val := by
  rw [Law.avg_add,testPair,smaller_swap]
  exact congrArg₂ (· + ·) ((binomial p P B r).trans (by rw [h]))
    ((binomial p (fun i => ¬ P i) B r).trans (by rw [pr_neg,h]))

theorem side_avg (p : Law I) (b : Selector v) (T : Parts A 3) (r : ℕ) :
    (iid p A).avg (fun x => sides b T x r) =
    (iid p (Fin 3)).avg (fun x => testPair (Fintype.card A) r (halfmass p b x).val) := by
  let P := fun y : T.val → I => b.up (y ∘ listing T)
  have e : Fintype.card ↥(T.valᶜ:Finset A) = Fintype.card A-3 := by
    rw [Fintype.card_coe,card_compl,size_part]
  refine (split_avg p T.val (fun y z =>
    flag ((positives (P y) z).card = r) +
    flag ((positives (fun i => ¬ P y i) z).card = r))).trans ?_
  simp_rw [fun y => count_pair p (P y) _ _ r e]
  exact permute_avg p (listing T) (fun x => testPair (Fintype.card A) r (halfmass p b x).val)

theorem facets_avg (p : Law I) (b : Selector v) (A : Type) [Fintype A] [DecidableEq A] (r : ℕ) :
    (iid p A).avg (fun x => facets b x r) =
    (iid p (Fin 3)).avg (fun x => facet (Fintype.card A) r (halfmass p b x).val) := by
  unfold facets
  rw [Law.avg_sum]
  simp_rw [fun t => side_avg p b t r]
  rw [sum_const,card_univ,pieces,nsmul_eq_mul]
  unfold facet
  rw [Law.avg_mul]
  rfl

end
end EpsNets3D.Transversals.Records
