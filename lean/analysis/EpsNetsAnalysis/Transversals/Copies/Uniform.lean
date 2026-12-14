module

public import EpsNetsAnalysis.Transversals.Copies.Flat

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]
  {P : I → Form E} {s u : Finset I} {i j : I} {c x y h : E} {v w : Form E}


/-- 附加参数允许第二组有单独的常数偏移。 -/
def paired (P : I → Form E) (s u : Finset I) :
    E × ℝ →ₗ[ℝ] (s → ℝ) × (u → ℝ) :=
  ((evaluate P s).comp (LinearMap.fst _ _ _)).prod
    (LinearMap.pi fun j => (P j.val).comp (LinearMap.fst _ _ _) + LinearMap.snd _ _ _)

theorem both (a : UnitAt P c) (l : Fit P s) (r : Fit P u) (m : SumAll P s u) :
    Function.Surjective (paired P s u) := by
  rintro ⟨f,g⟩
  obtain ⟨x,e⟩ := fit_iff.mp l f
  obtain ⟨y,q⟩ := fit_iff.mp r g
  obtain ⟨z,⟨t,p⟩,w,⟨b,k⟩,h⟩ := Submodule.mem_sup.mp (m (x-y))
  refine ⟨(x-z+t • c,-(b+t)),Prod.ext ?_ ?_⟩
  · funext i
    have j : P i x=f i := congrFun e i
    change P i (x-z+t • c)=f i
    rw [map_add,map_sub,map_smul,a,smul_eq_mul,mul_one,p _ i.property,j]
    ring
  funext i
  have j : P i y=g i := congrFun q i
  have n := congrArg (P i) h
  rw [map_add,map_sub,k _ i.property] at n
  change P i (x-z+t • c)+ -(b+t)=g i
  rw [map_add,map_sub,map_smul,a,smul_eq_mul,mul_one]
  linarith only [j,n]

theorem packed (a : UnitAt P c) (p : x ∈ flat P s) (q : x ∈ flat P u) :
    ∃ t b : ℝ,paired P s u (x-t • c,b)=0 := by
  obtain ⟨t,f⟩ := p
  obtain ⟨r,g⟩ := q
  refine ⟨t,t-r,Prod.ext ?_ ?_⟩
  · funext i
    change P i (x-t • c)=0
    rw [map_sub,map_smul,a,smul_eq_mul,mul_one,f _ i.property,sub_self]
  funext i
  change P i (x-t • c)+(t-r)=0
  rw [map_sub,map_smul,a,smul_eq_mul,mul_one,g _ i.property]
  ring

theorem uniform [FiniteDimensional ℝ E] (a : UnitAt P c) (d : finrank ℝ E=6)
    (g : Spread P 5) (b : Vertical P v) (e : v c=0)
    (l : s.Nonempty) (r : u.Nonempty) (n : s.card+u.card=6)
    (m : SumAll P s u) (p : x ∈ flat P s) (q : x ∈ flat P u) (z : v x=0) :
    ∃ t : ℝ,x=t • c := by
  obtain ⟨y,w,f,j⟩ := b s u ⟨l,r,n.le⟩
  obtain ⟨t,h,k⟩ := packed a w f
  have i : v (y-t • c) ≠ 0 := by simpa [map_sub,e] using j
  have o : (y-t • c,h) ≠ (0 : E × ℝ) := fun d =>
    i ((congrArg v (show y-t • c=0 from congrArg Prod.fst d)).trans (map_zero _))
  have D : finrank ℝ (E × ℝ)=finrank ℝ ((s → ℝ) × (u → ℝ))+1 := by
    simp [finrank_prod,d,n]
  have cs := card_pos.mpr l
  have cu := card_pos.mpr r
  have J := (one_kernel o k D).mpr (both a (g s (by omega)) (g u (by omega)) m)
  obtain ⟨α,β,O⟩ := packed a p q
  obtain ⟨ρ,R⟩ := J _ O
  have j₁ : x-α • c=ρ • (y-t • c) := congrArg Prod.fst R
  have j₂ := congrArg v j₁
  rw [map_sub,map_smul,e,smul_zero,z,sub_zero,map_smul,smul_eq_mul] at j₂
  rw [(mul_eq_zero.mp j₂.symm).resolve_right i,zero_smul] at j₁
  exact ⟨α,sub_eq_zero.mp j₁⟩

end
end EpsNets3D.Transversals.Copies
