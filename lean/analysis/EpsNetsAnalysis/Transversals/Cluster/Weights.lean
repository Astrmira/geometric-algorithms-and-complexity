module

public import EpsNetsAnalysis.Transversals.Cluster.Pairs
public import EpsNetsAnalysis.Transversals.Cluster.Coefficients

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

def mass (m : ℕ) (e : Arc) := wa e+(m-1)*wb e
def scale (m : ℕ) := 56+(m-1)*84
def weight : Disk m → ℕ
  | .inl (e,_) => mass m e
  | .inr _ => 0

theorem total (m : ℕ) : (∑ d : Disk m,weight d) = m*scale m := by
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type]
  simp only [weight,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,mul_zero,add_zero,
    ←mul_sum,mass,sum_add_distrib,totals.1,totals.2,scale]

theorem side_total (b : Bool) (m : ℕ) :
    (∑ d : Disk m, if sign d=b then weight d else 0) =
      m*(half b wa+(m-1)*half b wb) := by
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type]
  have z : (∑ t : Unit, if sign (m:=m) (.inr t)=b then weight (m:=m) (.inr t) else 0) = 0 :=
    by simp [weight]
  rw [z,add_zero,half,half,mul_sum,←sum_add_distrib,mul_sum]
  apply sum_congr rfl
  intro e _
  by_cases h : side (key e)=b <;> simp [sign,idx,h,weight,mass]

theorem side_cap (b : Bool) (m : ℕ) :
    4*(∑ d : Disk m, if sign d=b then weight d else 0) ≤ 3*(m*scale m) := by
  rw [side_total,scale]
  nlinarith only [Nat.mul_le_mul_left m (sides b).1,
    Nat.mul_le_mul_left (m*(m-1)) (sides b).2]

theorem contribution (p : Particle m) (e : Arc) :
    (∑ a : Fin m, if blocks (.inl (e,a)) p then weight (.inl (e,a)) else 0) =
      m*(if full (key e) p.1 then mass m e else 0) +
      (if contact (key e) p.1 then mass m e else 0) := by
  by_cases h : contact (key e) p.1
  · obtain ⟨i,b⟩ := p
    have u := disjoint h
    change contact (key e) i at h
    change ¬full (key e) i at u
    simp [h,u,singleton e h,weight]
  simp [blocks,idx,h,weight]

theorem lost (p : Particle m) :
    (∑ d : Disk m, if blocks d p then weight d else 0) =
      14+33*(m-1)+18*(m-1)^2 := by
  rw [Fintype.sum_sum_type,Fintype.sum_prod_type]
  have z : (∑ t : Unit, if blocks (.inr t) p then weight (m:=m) (.inr t) else 0) = 0 := by simp [weight]
  rw [z,add_zero]
  simp_rw [contribution]
  rw [sum_add_distrib,←mul_sum]
  have l : bulk p.1 (mass m) = bulk p.1 wa + (m-1)*bulk p.1 wb := by
    unfold bulk
    rw [mul_sum,←sum_add_distrib]
    apply sum_congr rfl
    intro i _
    by_cases e : full (key i) p.1 <;> simp [mass,e]
  have k : tip p.1 (mass m) = tip p.1 wa + (m-1)*tip p.1 wb := by
    unfold tip
    rw [mul_sum,←sum_add_distrib]
    apply sum_congr rfl
    intro i _
    by_cases e : contact (key i) p.1 <;> simp [mass,e]
  change m*bulk p.1 (mass m)+tip p.1 (mass m) = _
  rw [l,k]
  obtain ⟨a,b,c⟩ := uniform p.1
  have d : m=(m-1)+1 := by have := p.2.isLt; omega
  conv_lhs => lhs;lhs;rw [d]
  rw [←a,←b,←c]
  ring

end
end EpsNets3D.Transversals.Cluster
