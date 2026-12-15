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


theorem spare (d : finrank ℝ E=6) (a : UnitAt P c) (b : Groups s u) :
    ∃ x,x ∈ flat P s ∧ x ∈ flat P u ∧ x ∉ Submodule.span ℝ {c} := by
  obtain ⟨⟨i,h⟩,⟨j,t⟩,g⟩ := b
  let M := (evaluate P s).prod (evaluate (fun k => P k-P j) (u.erase j))
  have z : ∃ y,y ≠ 0 ∧ M y=0 := by
    by_contra! n
    have m := LinearMap.ker_eq_bot.mp ((LinearMap.ker_eq_bot' (f:=M)).mpr
      (fun y e => Classical.byContradiction fun w => n y w e))
    have l := LinearMap.finrank_le_finrank_of_injective m
    rw [d,finrank_prod,finrank_pi,finrank_pi,Fintype.card_coe,Fintype.card_coe] at l
    have r := card_erase_add_one t
    omega
  obtain ⟨x,w,r⟩ := z
  have f (k) (o : k ∈ s) : P k x=0 := congrFun (congrArg Prod.fst r) ⟨k,o⟩
  refine ⟨x,⟨0,f⟩,⟨P j x,?_⟩,?_⟩
  · intro k e
    by_cases l : k=j
    · rw [l]
    exact sub_eq_zero.mp (congrFun (congrArg Prod.snd r) ⟨k,mem_erase.mpr ⟨l,e⟩⟩)
  intro q
  obtain ⟨t,rfl⟩ := Submodule.mem_span_singleton.mp q
  have p := f i h
  rw [map_smul,a,smul_eq_mul,mul_one] at p
  exact w (by rw [p,zero_smul])

def atPoint (x : E) : Form (Form E) := LinearMap.applyₗ x

theorem vertical [Fintype I] (d : finrank ℝ E=6) (a : UnitAt P c)
    (b : v c=0) (S : Finset E) :
    ∃ v' : Form E,v' c=0 ∧ Vertical P v' ∧ ∀ x ∈ S,0 < v x → 0 < v' x := by
  let G := {j : Finset I × Finset I // Groups j.1 j.2}
  choose z l r n using fun j : G => spare d a j.property
  obtain ⟨f,h,p,q⟩ := move (LinearMap.ker (atPoint c)) v b (S.image atPoint)
    (univ.image fun j : G => atPoint (z j))
  refine ⟨f,h,?_,fun x t => p _ (mem_image_of_mem atPoint t)⟩
  intro s u g
  let j : G := ⟨(s,u),g⟩
  obtain ⟨w,m,e⟩ := Submodule.exists_le_ker_of_notMem (n j)
  have b' : w c=0 := e (Submodule.mem_span_singleton_self c)
  exact ⟨z j,l j,r j,q _ (mem_image_of_mem _ (mem_univ j)) ⟨w,b',m⟩⟩

end
end EpsNets3D.Transversals.Copies
