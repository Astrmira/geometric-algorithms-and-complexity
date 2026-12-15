module

public import EpsNetsAnalysis.Transversals.Lattice.Physical
public import EpsNetsAnalysis.Transversals.Lattice.Fractional

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical

variable {J : Type}

/-- 一组实际需求行和每个无向列分给本组的费用。 -/
structure Cell (J : Type) where
  rows : Finset (Finset J)
  price : J → ℝ

namespace Cell

def val (S : Finset J) (i : J) : ℝ := if i ∈ S then 1 else 0
def unit (i j : J) : ℝ := if i = j then 1 else 0
def bit (S : Finset J) (i : J) : Bool := decide (i ∈ S)
def pay (X : Cell J) (S : Finset J) := ∑ j ∈ S, X.price j

theorem val_nonneg (S : Finset J) (i : J) : 0 ≤ val S i := by
  unfold val
  split <;> norm_num

theorem from_bit (S : Finset J) (i : J) : ((bit S i).toNat : ℝ) = val S i := by
  by_cases m : i ∈ S <;> simp [bit, val, m]

theorem sum_unit (S : Finset J) (i : J) : ∑ j ∈ S, unit i j = val S i := by
  simp [unit, val]

def splice (X Y : Cell J) (m : J) : Cell J where
  rows := X.rows ∪ Y.rows
  price j := X.price j + unit m j + Y.price j

theorem splice_pay (X Y : Cell J) (m : J) (S : Finset J) :
    (X.splice Y m).pay S = X.pay S + val S m + Y.pay S := by
  simp only [pay,splice,sum_add_distrib,sum_unit]

theorem hit_splice {X Y : Cell J} {m : J} {S : Finset J} :
    Hit (X.splice Y m).rows S ↔ Hit X.rows S ∧ Hit Y.rows S := by
  exact forall_mem_union

theorem mono {R : Finset (Finset J)} {S T : Finset J} (h : Hit R S) (sub : S ⊆ T) :
    Hit R T := by
  intro r m
  obtain ⟨i,hi,hs⟩ := h r m
  exact ⟨i,hi,sub hs⟩

end Cell

namespace Chart
open Cell

/-- label 把有限表的局部列号换为整图的实际无向边。 -/
def mapped (D : Chart) (label : ℕ → J) : Cell J where
  rows := D.rows.toFinset.image fun r =>
    ((range D.width).filter fun i => r.testBit i = true).image label
  price j := (∑ i ∈ range D.width, (D.price i : ℝ) * unit (label i) j) / 2

theorem mapped_pay (D : Chart) (label : ℕ → J) (S : Finset J) :
    (D.mapped label).pay S = D.charge (fun i => val S (label i)) := by
  simp only [pay, mapped, ← sum_div, charge]
  rw [sum_comm]
  simp only [← mul_sum, sum_unit]

theorem mapped_hit (D : Chart) (label : ℕ → J) {S : Finset J}
    (h : Hit (D.mapped label).rows S) : D.covers (fun i => val S (label i)) := by
  intro r hr
  obtain ⟨j,m,n⟩ := h _ (mem_image.mpr ⟨r,List.mem_toFinset.mpr hr,rfl⟩)
  obtain ⟨i,q,rfl⟩ := mem_image.mp m
  obtain ⟨ri,bit⟩ := mem_filter.mp q
  have le : (↑(r.testBit i).toNat : ℝ) * val S (label i) ≤
      ∑ k ∈ range D.width, (↑(r.testBit k).toNat : ℝ) * val S (label k) := by
    refine single_le_sum (f:=fun k => (↑(r.testBit k).toNat : ℝ) * val S (label k)) ?_ ri
    exact fun k _ => mul_nonneg (Nat.cast_nonneg _) (val_nonneg _ _)
  simpa [bit, Cell.val, n] using le

theorem mapped_plan (D : Chart) (label : ℕ → J) {active : Finset ℕ} {c : ℕ}
    (h : D.Plan active c) (active_bound : ∀ i ∈ active, i < D.width) :
    ∃ S : Finset J, S.card ≤ c ∧ ∀ U : Finset J,
      S ⊆ U → (∀ i ∈ active, label i ∈ U) → Hit (D.mapped label).rows U := by
  obtain ⟨inside, len, private_inside, witness⟩ := h
  refine ⟨inside.toFinset.image label, ?_, ?_⟩
  · exact (card_image_le.trans (List.toFinset_card_le _)).trans_eq len
  intro U hs hp r hr
  obtain ⟨mask,hm,rfl⟩ := mem_image.mp hr
  obtain ⟨i,hi,bit⟩ := witness mask (List.mem_toFinset.mp hm)
  have bound : i < D.width := by
    rcases hi with a|a
    · exact (private_inside i a).1
    · exact active_bound i a
  refine ⟨label i, mem_image.mpr ⟨i,mem_filter.mpr ⟨mem_range.mpr bound,bit⟩,rfl⟩,?_⟩
  exact hi.elim (fun a => hs (mem_image.mpr ⟨i,List.mem_toFinset.mpr a,rfl⟩)) (hp i)

end Chart

end
end EpsNets3D.Transversals.Lattice
