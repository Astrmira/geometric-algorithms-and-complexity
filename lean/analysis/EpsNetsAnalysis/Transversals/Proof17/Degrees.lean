module

public import EpsNetsAnalysis.Transversals.Proof17.Links

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem links (g : General v univ) (m : 4 ≤ Fintype.card A) (h : y ∈ nb v x) :
    (across v {y,x}).card = 2 := by
  obtain ⟨d,t⟩ := in_nb.mp h
  have c : ({y,x} : Finset A).card = 2 := card_eq_two.mpr ⟨y,x,d,rfl⟩
  let D : Parts A 2 := ⟨_,mem_powersetCard.mpr ⟨subset_univ _,c⟩⟩
  have r := ridge g m D
  have f : flag (Fan.facet v D.val) = 1 := ite_eq_left t
  rw [f,mul_one] at r
  have z := step_sum v {y,x}
  -- 三元组直接由一条边添一个顶点得到。
  have l : ({y,x} : Finset A).card+1 = 3 := by omega
  generalize ({y,x} : Finset A).card+1 = n at z l
  subst n
  exact_mod_cast (z.symm.trans r)

theorem degree_sum (g : General v univ) (m : 4 ≤ Fintype.card A) (e : points v univ = univ) :
    (∑ i : A, (nb v i).card) + 12 = 6*Fintype.card A := by
  have st (i : A) : ((nb v i).card : ℝ) =
      ∑ D : Parts A 2, flag (i ∈ D.val) * flag (Fan.facet v D.val) := by
    have t := step_sum v {i}
    have l : ({i} : Finset A).card+1 = 2 := by simp
    generalize ({i} : Finset A).card+1 = n at t l
    subst n
    simpa only [singleton_subset_iff,nb] using t.symm
  have u (D : Parts A 2) : (∑ i : A, flag (i ∈ D.val)) = 2 := by
    rw [flag_sum]
    convert (show (D.val.card:ℝ) = 2 by rw [size_part];norm_num) using 3
    ext;simp
  have h : (∑ i : A, ((nb v i).card : ℝ)) = 2*(3*(Fintype.card A:ℝ)-6) := by
    simp_rw [st]
    rw [sum_comm]
    simp_rw [← sum_mul,u]
    rw [← mul_sum,edges g m e]
  have z : (∑ i : A, ((nb v i).card : ℝ)) + 12 = 6*Fintype.card A := by linarith
  exact_mod_cast z

theorem near_across (g : General v univ) (m : 4 ≤ Fintype.card A)
    (h : y ∈ nb v x) (u : z ∈ across v {y,x}) : z ∈ nb v x ∩ nb v y := by
  have t := (in_nb.mp h).1
  obtain ⟨_,n,w⟩ := mem_filter.mp u
  simp only [mem_insert,mem_singleton,not_or] at n
  have c : ({z,y,x} : Finset A).card = 3 := card_eq_three.mpr ⟨z,y,x,n.1,n.2,t,rfl⟩
  let T : Parts A 3 := ⟨_,mem_powersetCard.mpr ⟨subset_univ _,c⟩⟩
  have f (j) (ne : z ≠ j) (l : j ∈ T.val) : z ∈ nb v j :=
    in_nb.mpr ⟨ne,shadow g m
      ⟨_,mem_powersetCard.mpr ⟨subset_univ _,card_eq_two.mpr ⟨z,j,ne,rfl⟩⟩⟩ T w
      (insert_subset (mem_insert_self ..) (singleton_subset_iff.mpr l))⟩
  exact mem_inter.mpr ⟨f x n.2 (by simp [T]),f y n.1 (by simp [T])⟩

end
end EpsNets3D.Transversals.Records.Small
