module

public import EpsNetsAnalysis.Transversals.Pairs.Caps

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A F : Finset E} {a b x y z c d u v : E} {r t : ℝ}

/-- 沿两个删点见证球心之间的线段，使两个补点也达到等距。 -/
theorem joint (i : a ∈ P) (j : b ∈ P) (n : ¬ Exact P {a,b})
    (h : x ∈ Completions P a b) (k : y ∈ Completions P a b) (w : x ≠ y) :
    ∃ c, gap a b c = 0 ∧ gap x y c = 0 ∧ gap a x c ≤ 0 ∧
      ∀ z ∈ P, z ∉ ({a,b,x,y} : Finset E) → 0 < gap a z c := by
  obtain ⟨u,e,p⟩ := witness h
  obtain ⟨v,f,q⟩ := witness k
  have m := missed i j n e p
  have l := missed i j n f q
  have r := p y (completion_iff.mp k).1 w.symm
  have s := q x (completion_iff.mp h).1 w
  obtain ⟨c,t,g,o⟩ := cross (a:=x) (b:=y) (u:=u) (v:=v)
      (by linarith [trans a x y u]) (by linarith [trans a x y v])
  have d := g a b e f
  have zz (z) (u : z ∈ P) (a' : z ≠ a) (b' : z ≠ b) (x' : z ≠ x) (y' : z ≠ y) :
      0 < gap a z c :=
    o a z (p z (outside.mpr ⟨u,a',b'⟩) x') (q z (outside.mpr ⟨u,a',b'⟩) y')
  refine ⟨c,d,t,?_,fun z u v => by simp at v; exact zz z u v.1 v.2.1 v.2.2.1 v.2.2.2⟩
  by_contra! l'
  apply n (of_tie i j d ?_)
  intro z u
  obtain ⟨k',a',b'⟩ := outside.mp u
  by_cases x' : z = x
  · exact x'.symm ▸ l'
  by_cases y' : z = y
  · rw [y', trans a x y,t,add_zero]
    exact l'
  exact zz z k' a' b' x' y'

theorem face (i : a ∈ P) (s : x ∈ Outside P a b) (r : y ∈ Outside P a b)
    (d : a ≠ b) (e : gap a b c = 0) (g : gap x y c = 0) (q : gap a x c ≤ 0)
    (l : ∀ z ∈ P, z ∉ ({a,b,x,y} : Finset E) → 0 < gap a z c) :
    Exact P {a,x,y} := by
  obtain ⟨j,_,m⟩ := outside.mp s
  obtain ⟨k,_,n⟩ := outside.mp r
  refine drop_contact (b:=b) (c:=c) (by simp [subset_iff]; grind)
    ⟨a,by simp⟩ (by simp [d.symm,m.symm,n.symm]) ?_ ?_
  · intro z p
    simp at p
    have o := trans a x b c
    have t := trans x y b c
    rcases p with rfl|rfl|rfl <;> linarith
  intro z p h v
  have u := l z p (by simp at h ⊢; tauto)
  linarith [trans a b z c]

/-- 任意互异三维样本，缺失对的两个补点强制四点迹与全部四个三点迹。 -/
theorem all_faces (d : a ≠ b) (n : ¬ Exact P {a,b})
    (h : x ∈ Completions P a b) (k : y ∈ Completions P a b) (w : x ≠ y) :
    Exact P {a,b,x,y} ∧ Exact P {a,b,x} ∧ Exact P {a,b,y} ∧
      Exact P {a,x,y} ∧ Exact P {b,x,y} := by
  obtain ⟨s,p⟩ := completion_iff.mp h
  obtain ⟨r,q⟩ := completion_iff.mp k
  have i := p.1 (show a ∈ ({a,b,x}:Finset E) by simp)
  have j := p.1 (show b ∈ ({a,b,x}:Finset E) by simp)
  obtain ⟨c,e,g,t,l⟩ := joint i j n h k w
  refine ⟨?_,p,q,face i s r d e g t l,?_⟩
  · have y' := (outside.mp r).1
    have x' := (outside.mp s).1
    refine cap (b:=a) (c:=c) (by simp [subset_iff]; grind)
      ⟨a,by simp⟩ ?_ l
    intro z u
    simp at u
    rw [flip]
    have o := trans a x y c
    rcases u with rfl|rfl|rfl|rfl
    · simp [gap]
    all_goals linarith
  · have flip' : Outside P a b = Outside P b a := by rw [Outside,Outside,pair_comm]
    rw [flip'] at s r
    refine face j s r d.symm (c:=c) (by rw [flip,e,neg_zero]) g
        (by linarith [trans a b x c]) ?_
    intro z u v
    have o := l z u (by simpa only [insert_comm a b] using v)
    linarith [trans a b z c]

end
end EpsNets3D.Transversals.Pairs
