module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Condition
public import EpsNetsAnalysis.Transversals.Rank.Value
public import EpsNetsAnalysis.Transversals.Moments.Order

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

variable {E : Exp I}

def weights (E : Exp I) := fun i => E (bit i)
def pairs (E : Exp I) := fun i j => E (bit i*bit j)

omit [Fintype I] in
theorem positive (h : Law E) (i : I) :
    0 ≤ weights E i ∧ weights E i ≤ 1 := by
  constructor
  · exact h.pos fun _ => by simp only [bit_apply];split <;> norm_num
  have a : 0 ≤ E (1-bit i) := h.pos fun _ => by simp only [Pi.sub_apply,Pi.one_apply,bit_apply];split <;> norm_num
  rw [map_sub,h.unit] at a
  exact sub_nonneg.mp a

omit [Fintype I] in
theorem second (h : Law E) (i j : I) :
    0 ≤ pairs E i j ∧ pairs E i j ≤ weights E i ∧
      weights E i+weights E j ≤ 1+pairs E i j := by
  have a : 0 ≤ E (bit i-bit i*bit j) := h.pos fun _ => by
    simp only [Pi.sub_apply,Pi.mul_apply,bit_apply];split_ifs <;> norm_num
  have b : 0 ≤ E (1+bit i*bit j-(bit i+bit j)) := h.pos fun _ => by
    simp only [Pi.sub_apply,Pi.add_apply,Pi.one_apply,Pi.mul_apply,bit_apply];split_ifs <;> norm_num
  rw [map_sub] at a
  rw [map_sub,map_add,h.unit,map_add] at b
  exact ⟨h.pos fun _ => by simp only [Pi.mul_apply,bit_apply];split_ifs <;> norm_num,
    sub_nonneg.mp a,sub_nonneg.mp b⟩

omit [Fintype I] in
theorem cyl_empty : cylinder (∅:Finset I) ∅ = 1 := by ext;simp [cylinder,miss_apply]
omit [Fintype I] in
theorem cyl_in (i : I) : cylinder {i} ∅ = bit i := by ext;simp [cylinder,bit,miss_apply]
omit [Fintype I] in
theorem cyl_out (i : I) : cylinder ∅ {i} = 1-bit i := by simp [cylinder,miss,lit]

theorem projected (h : Law E) (a : conditional R 2 E) : Moment.SA R (weights E) (pairs E) := by
  have l (j) : 1 ≤ load R (weights E) j := by
    have v := a j ∅ ∅ (by simp)
    rw [cyl_empty,h.unit,mul_one,line,map_sum] at v
    exact v
  refine ⟨⟨fun i => (positive h i).1,fun i => (positive h i).2,l⟩,?_,?_,
    fun i j => (second h i j).1,fun i j => (second h i j).2.1,fun i j => (second h i j).2.2,?_,?_⟩
  · intro i
    rw [pairs,weights,←pow_two,bit_idem]
  · intro i j
    rw [pairs,pairs,mul_comm]
  · intro i j
    have v := a j {i} ∅ (by simp)
    rw [cyl_in,mul_comm,line,mul_sum,map_sum] at v
    exact v
  intro i j
  have v := a j ∅ {i} (by simp)
  rw [cyl_out,map_sub,h.unit,mul_comm,sub_mul,one_mul,line,mul_sum,map_sub,map_sum,map_sum,
    ←sum_sub_distrib] at v
  exact v

theorem matrix (h : Law E) : Moment.PSD (weights E) (pairs E) := by
  intro z
  let f := ∑ i,z i • bit i
  have l : Moment.lin (weights E) z = E f := by
    simp only [Moment.lin,weights,f,map_sum,map_smul,smul_eq_mul,mul_comm]
  have q : Moment.quad (pairs E) z = E (f^2) := by
    unfold f Moment.quad
    rw [pow_two,sum_mul,map_sum]
    refine sum_congr rfl fun i _ => ?_
    rw [mul_sum,mul_sum,map_sum]
    refine sum_congr rfl fun j _ => ?_
    rw [smul_mul_assoc,mul_smul_comm,map_smul,map_smul]
    simp only [pairs,smul_eq_mul,mul_comm]
  rw [l,q]
  exact h.jensen _

theorem sdp_upper (h : Solvable R) : Moment.sdp R ≤ 2*lp R := by
  obtain ⟨E,u,w,c⟩ := sa h 2
  have f := projected u w
  have b : BddBelow {y : ℝ | ∃ x M,Moment.SA R x M ∧ Moment.PSD x M ∧ (∑ i,x i)=y} := by
    refine ⟨0,?_⟩
    rintro _ ⟨x,M,z,_,rfl⟩
    exact sum_nonneg fun i _ => z.lo i
  rw [cost_sum,map_sum] at c
  norm_num at c
  exact le_trans (csInf_le b ⟨_,_,f,matrix u,rfl⟩) c

end
end EpsNets3D.Transversals.Bernoulli16
