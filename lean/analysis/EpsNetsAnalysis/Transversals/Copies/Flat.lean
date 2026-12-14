module

public import EpsNetsAnalysis.Transversals.Polyhedral.Facet

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]
  {P : I → Form E} {s u : Finset I} {i j : I} {c x y h : E} {v w : Form E}


/-- 可在标号集合上取常值的全部系数向量。 -/
def flat (P : I → Form E) (s : Finset I) : Submodule ℝ E where
  carrier := {x | ∃ a : ℝ,∀ i ∈ s,P i x=a}
  zero_mem' := ⟨0,by simp⟩
  add_mem' := by
    rintro x y ⟨a,d⟩ ⟨b,e⟩
    exact ⟨a+b,fun i t => by rw [map_add,d i t,e i t]⟩
  smul_mem' := by
    rintro a x ⟨b,d⟩
    exact ⟨a*b,fun i t => by rw [map_smul,d i t,smul_eq_mul]⟩

def Groups (s u : Finset I) := s.Nonempty ∧ u.Nonempty ∧ s.card+u.card ≤ 6

def Vertical (P : I → Form E) (v : Form E) :=
  ∀ s u,Groups s u → ∃ z,z ∈ flat P s ∧ z ∈ flat P u ∧ v z ≠ 0

def SumAll (P : I → Form E) (s u : Finset I) := ∀ z,z ∈ flat P s ⊔ flat P u

theorem unrestricted {M : Submodule ℝ E} (a : x ∈ M) (b : v x ≠ 0)
    (e : LinearMap.ker v ≤ M) (y : E) : y ∈ M := by
  have n : y-(v y/v x) • x ∈ M := by
    apply e
    rw [LinearMap.mem_ker,map_sub,map_smul,smul_eq_mul,div_mul_cancel₀ _ b,sub_self]
  simpa using M.add_mem n (M.smul_mem (v y/v x) a)

theorem distinct (g : Spread P 5)
    (t : ∀ s u,Groups s u → h ∈ flat P s ⊔ flat P u → SumAll P s u) :
    Function.Injective (fun i => P i h) := by
  intro i j e
  by_contra m
  have a : h ∈ flat P {i,j} := ⟨P j h,by simp [e]⟩
  have d : ({i,j} : Finset I).card=2 := card_pair m
  have l := t {i,j} {i,j} ⟨insert_nonempty _ _,insert_nonempty _ _,by rw [d];decide⟩
    (Submodule.mem_sup_left a)
  obtain ⟨x,r⟩ := g {i,j} (by omega) (fun k => if k=i then 1 else 0)
  have y : x ∈ flat P {i,j} := by simpa using l x
  obtain ⟨z,f⟩ := y
  have n := (r i (by simp)).symm.trans ((f i (by simp)).trans
    ((f j (by simp)).symm.trans (r j (by simp))))
  simp [Ne.symm m] at n

theorem horizontal [Fintype I] (g : Spread P 5) (a : Vertical P v) :
    ∃ h,v h=0 ∧ Function.Injective (fun i => P i h) ∧
      ∀ s u,Groups s u → h ∈ flat P s ⊔ flat P u → SumAll P s u := by
  obtain ⟨h,p,b⟩ := avoid (LinearMap.ker v)
    (fun j : Finset I × Finset I => flat P j.1 ⊔ flat P j.2)
  have t (s u) (d : Groups s u) (e : h ∈ flat P s ⊔ flat P u) : SumAll P s u := by
    obtain ⟨x,l,_,z⟩ := a s u d
    exact unrestricted (Submodule.mem_sup_left l) z (b (s,u) e)
  exact ⟨h,p,distinct g t,t⟩

end
end EpsNets3D.Transversals.Copies
