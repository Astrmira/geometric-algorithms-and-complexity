module

public import EpsNetsAnalysis.Transversals.Remaining.DrawRank

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

def Separates (x : A → Space 3) (y : B → Space 3) :=
  ∃ a : Score, ∀ i j, a (x i) < a (y j)

variable [DecidableEq A]

def cut (v : A → Space 3) (S : Finset A) :=
  Separates (fun i : (Sᶜ:Finset A) => v i.val) (fun j : S => v j.val)

def countCuts (v : A → Space 3) (k : ℕ) :=
  ∑ S : Parts A k, flag (cut v S.val)

def cardTriangle (_m k : ℕ) (e : ℕ → ℝ) :=
  2 + (e (k-1) + if k = 1 then 0 else e (k-2))/2

-- 经典三维 k-集计数公式。k=1 时右边只含第零层。
def Euler3 :=
  ∀ {A : Type} [Fintype A] [DecidableEq A] (v : A → Space 3),
    General v univ → 4 ≤ Fintype.card A → ∀ (b : Selector v) (k : ℕ),
    1 ≤ k → k < Fintype.card A →
    countCuts v k = cardTriangle (Fintype.card A) k (facets b id)

theorem ways_one (v : A → Space 3) :
    countCuts v 1 = ((points v univ).card:ℝ) := by
  let y (i : A) : Parts A 1 := ⟨{i},mem_powersetCard.mpr ⟨subset_univ _,card_singleton _⟩⟩
  have h : Function.Bijective y := by
    constructor
    · intro i j e
      have t : ({i}:Finset A) = {j} := congrArg Subtype.val e
      simpa using t
    · intro S
      obtain ⟨i,m⟩ := card_eq_one.mp (size_part S)
      exact ⟨i,Subtype.ext m.symm⟩
  have g (i) : cut v {i} ↔ ∃ a : Score, ∀ j ∈ univ, j ≠ i → a (v j) < a (v i) := by
    constructor
    · rintro ⟨a,b⟩
      exact ⟨a,fun j _ t => b ⟨j,mem_compl.mpr (by simpa using t)⟩ ⟨i,mem_singleton_self _⟩⟩
    · rintro ⟨a,b⟩
      refine ⟨a,fun j k => ?_⟩
      change a (v j.val) < a (v k.val)
      rw [mem_singleton.mp k.property]
      exact b _ (mem_univ _) (fun z => mem_compl.mp j.property (mem_singleton.mpr z))
  unfold countCuts points
  rw [← (Equiv.ofBijective y h).sum_comp]
  exact (sum_congr rfl (fun i _ => congrArg flag (propext (g i)))).trans (flag_sum _ _)

theorem count_range (v : A → Space 3) (k : ℕ) :
    0 ≤ countCuts v k ∧ countCuts v k ≤ ((Fintype.card A).choose k:ℝ) := by
  refine ⟨sum_nonneg fun _ _ => flag_nn _,?_⟩
  refine (sum_le_sum (s:=univ) (fun i _ => flag_le (cut v (i : Parts A k).val))).trans_eq ?_
  rw [sum_const,card_univ,pieces,nsmul_eq_mul,mul_one]

end
end EpsNets3D.Transversals.Records
