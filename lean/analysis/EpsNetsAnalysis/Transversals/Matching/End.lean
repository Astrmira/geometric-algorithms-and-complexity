module

public import EpsNetsAnalysis.Transversals.Matching.Tips

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

theorem Compare.turn (C : Compare M F) (a : x ∈ F.adj y) : y ∈ A.adj x :=
  C.sub _ ((F.symm _ _).mp a)

theorem Compare.out (C : Compare M F) (a : x ∈ F.adj y) :
    y ∈ A.adj (M.p (M.p x)) := by rw [back];exact C.turn a

theorem Compare.nolight (C : Compare M F) (g : 0 < M.u F (M.p z))
    (e : y ∈ F.adj z) (h : M.Lit F y) : False := by
  obtain ⟨t,hm,b⟩ := exists_loose g
  have r := h.tip C
  have sep := r.apart g (fun a => F.free z (a ▸ e))
  rcases h with l|l
  · obtain ⟨s,f,a,n⟩ := l.escape t
    exact no2 C.loc a b n (opposite (r.busy C)) (C.partner g) sep.flip
      (C.turn f) (C.out e) (C.sub _ hm)
  obtain ⟨k,m,p,d⟩ := l.root z
  obtain ⟨s,f,a,n⟩ := p.escape t
  have tk := p.tip C
  exact no3 C.loc a b n (opposite (tk.busy C)) (opposite (r.busy C)) (C.partner g)
    (tk.pair r (p.different l)).flip.right (tk.apart g d).flip sep.flip
    (C.turn f) (C.out m) (C.out e) (C.sub _ hm)

/-- 两端都没有自由邻居的孤立配对。 -/
structure Quiet (M : Matching A) (F : Graph I) (z : I) : Prop where
  paired : M.p z ≠ z
  left : M.u F z = 0
  right : M.u F (M.p z) = 0

theorem Quiet.flip (q : M.Quiet F z) : M.Quiet F (M.p z) :=
  ⟨opposite q.paired,q.right,by simp [q.left]⟩

theorem Quiet.elsewhere (q : M.Quiet F z) (h : M.Tip F y) : M.separate y z := by
  have a := h.pos
  constructor
  · intro e; rw [e,q.right] at a;omega
  · intro e; rw [e,q.left] at a;omega

theorem Quiet.hh (q : M.Quiet F z) (C : Compare M F)
    (e : x ∈ F.adj z) (f : y ∈ F.adj (M.p z))
    (a : M.Heavy F x) (b : M.Heavy F y) : x = y := by
  by_contra n
  have r := a.tip C
  have l := b.tip C
  obtain ⟨t,m,w⟩ := exists_loose l.pos
  obtain ⟨s,g,v,h⟩ := a.escape t
  exact no3 C.loc v w h (opposite (r.busy C)) q.paired (l.busy C)
    (q.elsewhere r).flip (r.pair l n).flip (q.elsewhere l).symm
    (C.turn g) (C.out e) (C.sub _ f) (C.sub _ m)

theorem Quiet.bh (q : M.Quiet F z) (C : Compare M F)
    (e : x ∈ F.adj z) (f : y ∈ F.adj (M.p z))
    (a : M.Boost F x) (b : M.Heavy F y) : False := by
  have r := a.tip
  have l := b.tip C
  obtain ⟨t,m,w⟩ := exists_loose l.pos
  obtain ⟨i,d,gi,n⟩ := a.root y
  have o := gi.tip C
  obtain ⟨s,g,v,h⟩ := gi.escape t
  exact no4 C.loc v w h (opposite (o.busy C)) (opposite (r.busy C)) q.paired (l.busy C)
    (o.pair r (gi.different a)).flip.right (q.elsewhere o).flip (o.pair l n).flip
    (q.elsewhere r).flip (r.pair l (b.different a).symm).flip (q.elsewhere l).symm
    (C.turn g) (C.out d) (C.out e) (C.sub _ f) (C.sub _ m)

theorem Quiet.bb (q : M.Quiet F z) (C : Compare M F)
    (e : x ∈ F.adj z) (f : y ∈ F.adj (M.p z))
    (a : M.Boost F x) (b : M.Boost F y) : x = y := by
  by_contra n
  obtain ⟨i,d,gi,_⟩ := a.root x
  obtain ⟨j,g',gj,ne⟩ := b.root i
  have o := gi.tip C
  have p := gj.tip C
  have r := a.tip
  have l := b.tip
  obtain ⟨t,m,w⟩ := exists_loose p.pos
  obtain ⟨s,g,v,h⟩ := gi.escape t
  exact no5 C.loc v w h (opposite (o.busy C)) (opposite (r.busy C)) q.paired
    (l.busy C) (p.busy C)
    (o.pair r (gi.different a)).flip.right (q.elsewhere o).flip
    (o.pair l (gi.different b)).flip (o.pair p ne.symm).flip
    (q.elsewhere r).flip (r.pair l n).flip (p.pair r (gj.different a)).symm.flip
    (q.elsewhere l).symm (q.elsewhere p).symm (p.pair l (gj.different b)).symm
    (C.turn g) (C.out d) (C.out e) (C.sub _ f) (C.sub _ g') (C.sub _ m)

theorem Quiet.only (q : M.Quiet F z) (C : Compare M F)
    (e : x ∈ F.adj z) (f : y ∈ F.adj (M.p z))
    (a : M.Lit F x) (b : M.Lit F y) : x = y := by
  rcases a with a|a <;> rcases b with b|b
  · exact q.hh C e f a b
  · exact (q.flip.bh C f (by simpa using e) b a).elim
  · exact (q.bh C e f a b).elim
  · exact q.bb C e f a b
end Matching

end
end EpsNets3D.Transversals.NetGraph
