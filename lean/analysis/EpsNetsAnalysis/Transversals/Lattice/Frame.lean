module

public import EpsNetsAnalysis.Transversals.Lattice.Circuit
public import EpsNetsAnalysis.Transversals.Lattice.SquareRows

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell NetGraph Incidence
variable {V E I J : Type} [Fintype V] [Fintype E] [Fintype I]

def Incidence.endAt (D : Incidence V E) (e : E) (b : Bool) :=
  if b then D.right e else D.left e

def allRows (lab : V → ℕ → J) (line : E → Cell J) :=
  (univ.biUnion fun v => (Chart.coreH.mapped (lab v)).rows) ∪
    (univ.biUnion fun e => (line e).rows)

/-- 只涉及实际行、端点编号和每一列的系数。没有给定整图解的读写函数或费用等式。 -/
structure Layout (D : Incidence V E) (P : I → ℤ × ℤ) where
  distinct : Function.Injective P
  lab : V → ℕ → I × I
  side : E → Bool → I × I
  slot : V → ℕ → E × Bool
  links : ∀ v j, j ∈ Chart.coreH.ports → lab v j = side (slot v j).1 (slot v j).2
  ends : ∀ v e d, (∃ j ∈ Chart.coreH.ports, slot v j = (e,d)) ↔ D.endAt e d = v
  track : E → Track
  line : E → Cell (I × I)
  k : E → ℕ
  odd : ∀ e, (track e).length = 2*k e + 1
  routes : ∀ e, Route (track e) (side e false) (side e true) (line e)
  square : SquareRows P (allRows lab line)
  capacity : ∀ j, (∑ v, (Chart.coreH.mapped (lab v)).price j) +
    ∑ e, (Cell.unit (side e false) j + (line e).price j + Cell.unit (side e true) j) ≤ 1

theorem hit_allRows {lab : V → ℕ → J} {line : E → Cell J} {S : Finset J} :
    Hit (allRows lab line) S ↔ (∀ v, Hit (Chart.coreH.mapped (lab v)).rows S) ∧
      ∀ e, Hit (line e).rows S := by
  have aux {K : Type} [Fintype K] (f : K → Finset (Finset J)) :
      Hit (univ.biUnion f) S ↔ ∀ v, Hit (f v) S := by
    constructor
    · exact fun h v r m => h r (mem_biUnion.mpr ⟨v,mem_univ _,m⟩)
    intro h r m
    obtain ⟨v,_,a⟩ := mem_biUnion.mp m
    exact h v r a
  exact forall_mem_union.trans (and_congr (aux _) (aux _))

namespace Layout

variable {D : Incidence V E} {P : I → ℤ × ℤ} (A : Layout D P)

theorem reduction : Reduction (distP P) (allRows A.lab A.line) :=
  A.square.reduction

def ports (v : V) (b : Signal E) :=
  Chart.coreH.ports.toFinset.filter fun j => b (A.slot v j).1 (A.slot v j).2 = true

theorem uses (v : V) (b : Signal E) :
    (∀ j ∈ Chart.coreH.ports, j ∈ A.ports v b) ↔ D.active b v := by
  constructor
  · intro h
    have g (e : E) (d : Bool) (he : D.endAt e d = v) : b e d = true := by
      obtain ⟨j,m,s⟩ := (A.ends v e d).mpr he
      have x := (mem_filter.mp (h j m)).2
      rw [s] at x
      exact x
    exact ⟨fun e he => g e false he, fun e he => g e true he⟩
  rintro ⟨hl,hr⟩ j m
  refine mem_filter.mpr ⟨List.mem_toFinset.mpr m, ?_⟩
  have t := (A.ends v (A.slot v j).1 (A.slot v j).2).mp ⟨j,m,rfl⟩
  cases h : (A.slot v j).2
  · rw [h] at t
    exact hl _ t
  · rw [h] at t
    exact hr _ t

def portBits (S : Finset (I × I)) : Signal E := fun e d => Cell.bit S (A.side e d)

theorem price_bound (S : Finset (I × I)) :
    (∑ v, (Chart.coreH.mapped (A.lab v)).pay S) +
      ∑ e, (Cell.val S (A.side e false) + (A.line e).pay S + Cell.val S (A.side e true))
       ≤ (S.card : ℝ) := by
  have h := sum_le_sum (s := S) (fun j _ => A.capacity j)
  rw [sum_add_distrib, sum_comm, sum_comm (s := S)] at h
  simpa only [sum_add_distrib, sum_unit, Cell.pay, sum_const, nsmul_eq_mul,mul_one] using h

theorem read {G : Graph I} (h : good (distP P) G) :
    ∃ (b : Signal E) (p : V → ℝ) (q : E → ℝ),
      (∀ v, Chart.hubRead (A.ports v b) (p v)) ∧
      (∀ e, (A.track e).wireRead (b e false) (b e true) (q e)) ∧
      (cost (forced (distP P)) : ℝ) + (∑ v, p v) + (∑ e, q e) ≤ cost G := by
  obtain ⟨S,hit,eq⟩ := A.reduction.project h
  obtain ⟨hv,he⟩ := hit_allRows.mp hit
  refine ⟨A.portBits S, fun v => (Chart.coreH.mapped (A.lab v)).pay S,
    fun e => Cell.val S (A.side e false) + (A.line e).pay S + Cell.val S (A.side e true),
    ?_, ?_, ?_⟩
  · intro v
    refine ⟨_, fun _ => val_nonneg _ _,Chart.coreH.mapped_hit _ (hv v),?_,
      Chart.coreH.mapped_pay _ _⟩
    intro j m
    rw [A.links v j m]
    simp only [ports, portBits, mem_filter, List.mem_toFinset, m, true_and,
      Cell.bit,decide_eq_true_eq, Cell.val]
    split_ifs <;> rfl
  · intro e
    unfold Track.wireRead portBits
    simp only [from_bit]
    exact ⟨_,(A.routes e).read (he e),rfl⟩
  · rw [← eq, Nat.cast_add, add_assoc]
    exact add_le_add le_rfl (A.price_bound S)

end Layout

end
end EpsNets3D.Transversals.Lattice
