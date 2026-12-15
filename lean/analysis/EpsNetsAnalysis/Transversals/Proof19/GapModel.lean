module

public import EpsNetsAnalysis.Transversals.Proof19.GapTransfer

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

theorem Gap.adjust {b' e' : ℕ} (w : Gap N t b e β) (p : α ≤ β) (u : b ≤ b')
    (v : e ≤ e') : Gap N t b' e' α := by
  obtain ⟨V,i,aV,d,x,s,c,r,h,y,z⟩ := w
  have a : 0 < N := by
    let : Nonempty V := ⟨s⟩
    rw [← c];exact Fintype.card_pos
  refine ⟨V,i,aV,d,x,s,c,r.trans u,⟨h.1,?_⟩,y.weaken p,z.weaken p⟩
  intro j l
  obtain ⟨w,g,f⟩ := h.2 j l
  exact ⟨w,g.trans (pow_le_pow_right₀ (by omega : 1 ≤ 6400000*(N:ℤ)) v),f⟩

theorem model [Nonempty J] [Nonempty K]
    (c : N = Fintype.card (Node I J K)) (h : Models R K b e N)
    (u : 0 < t) (v : 0 < q) (p : 32*q ≤ Fintype.card I)
    (a : 10*q*Fintype.card (Block I J)^2 ≤ Fintype.card K * Fintype.card I)
    (z : Solvable R) (l : (Fintype.card I:ℝ)/2 < opt R)
    {E : Exp I} (w : Relax R t true E) (y : E cost = (Fintype.card I:ℝ)/q) :
    Gap N t b e (5*(q:ℝ)/12) := by
  obtain ⟨d,f,x,g,H⟩ := h.2
  let r := Classical.arbitrary K
  refine ⟨Node I J K,inferInstance,inferInstance,d,x,sol r,c.symm,f,g,?_,?_⟩
  · obtain ⟨o,G,p',s,m⟩ := H.source_lift z u w r
    refine ⟨G,p',s,?_⟩
    rw [o,Nat.cast_add,Nat.cast_one]
    rw [y] at m
    exact single_ratio (by positivity) (by exact_mod_cast p) l m
  obtain ⟨G,g,s,m⟩ := H.graph_lift u w
  refine ⟨G,g,s,?_⟩
  rw [y] at m
  exact gap_ratio (by positivity) (by positivity : (0:ℝ) < Fintype.card K) (by exact_mod_cast p)
    (by exact_mod_cast a) l (by exact_mod_cast (H.interval z).1) m

end
end EpsNets3D.Transversals.Hard.Rate
