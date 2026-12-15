module

public import EpsNetsAnalysis.Transversals.Rows.Compress
public import EpsNetsAnalysis.Transversals.Rows.Sweep

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable {M : Finset I}

def pass (F : I → X → Prop) (lo : I → ℕ) (w : I → ℝ) (i j : I) :=
  if lo i=lo j ∧ touches F i j then w i else 0

def moved (S : Finset I) (F : I → X → Prop) (lo : I → ℕ) (w : I → ℝ) (j : I) :=
  ∑ i ∈ S,pass F lo w i j

theorem moved_pos (d : ∀ i ∈ S,0 ≤ w i) (F : I → X → Prop) (lo : I → ℕ) (j : I) :
    0 ≤ moved S F lo w j :=
  sum_nonneg fun i m => ite_nonneg (d i m) le_rfl

theorem moved_sum (d : ∀ i ∈ S,0 ≤ w i)
    (v : ∀ i ∈ S,(neighbors M F lo i).card ≤ 3) :
    (∑ j ∈ M,moved S F lo w j) ≤ 3*∑ i ∈ S,w i := by
  unfold moved pass
  rw [sum_comm,mul_sum]
  apply sum_le_sum
  intro i m
  rw [←sum_filter,sum_const,nsmul_eq_mul]
  apply mul_le_mul_of_nonneg_right _ (d i m)
  exact_mod_cast v i m

theorem Represents.transfer (p : Represents S F lo M) (d : ∀ i ∈ S,0 ≤ w i)
    (y : X → ℕ) (x : X) :
    depth S (suffix F lo y) w x ≤ depth M (suffix F lo y) (moved S F lo w) x := by
  rw [depth_filter M]
  unfold moved
  rw [sum_comm]
  apply sum_le_sum
  intro i m
  have a (j : I) (_ : j ∈ M.filter fun j => suffix F lo y j x) : 0 ≤ pass F lo w i j :=
    ite_nonneg (d i m) le_rfl
  by_cases q : suffix F lo y i x
  · obtain ⟨j,u,l,r⟩ := p.2 i m x q.1
    have g : j ∈ M.filter fun j => suffix F lo y j x := mem_filter.mpr ⟨u,r,l ▸ q.2⟩
    rw [ite_eq_left q]
    apply le_trans _ (single_le_sum a g)
    exact le_of_eq (ite_eq_left (show lo i=lo j ∧ touches F i j from ⟨l,x,q.1,r⟩)).symm
  rw [ite_eq_right q]
  exact sum_nonneg a

theorem overlap (p : Represents S F lo M)
    (v : ∀ i ∈ S,(neighbors M F lo i).card ≤ 3)
    (l : ∀ i ∈ S,lo i < m) (y : X → ℕ) (x : X) :
    (M.filter fun j => suffix F lo y j x).card ≤ 3*m := by
  let A := M.filter fun j => suffix F lo y j x
  have t : ∀ i ∈ A,lo i ∈ range m :=
    fun _ u => mem_range.mpr (l _ (p.1 (mem_filter.mp u).1))
  have b (r : ℕ) : (A.filter fun j => lo j=r).card ≤ 3 := by
    rcases (A.filter fun j => lo j=r).eq_empty_or_nonempty with z|⟨i,u⟩
    · rw [z];simp
    obtain ⟨e,rfl⟩ := mem_filter.mp u
    obtain ⟨a,k,_⟩ := mem_filter.mp e
    apply le_trans _ (v i (p.1 a))
    apply card_le_card
    intro j z
    obtain ⟨q,r⟩ := mem_filter.mp z
    obtain ⟨c,h,_⟩ := mem_filter.mp q
    exact mem_filter.mpr ⟨c,r.symm,x,k,h⟩
  change A.card ≤ _
  rw [card_eq_sum_card_fiberwise t]
  apply (sum_le_sum (s:=range m) (fun i _ => b i)).trans
  simp [mul_comm]


end
end EpsNets3D.Transversals.Rows
