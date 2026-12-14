module

public import EpsNetsAnalysis.Transversals.Copies.Vertical
public import EpsNetsAnalysis.Transversals.Copies.Uniform
public import EpsNetsAnalysis.Transversals.LiftFive.Hyperplane

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}


def c0 : V := Pi.single 0 1

def point (p : V) : Form V where
  toFun x := p ⬝ᵥ x
  map_add' _ _ := dotProduct_add _ _ _
  map_smul' _ _ := dotProduct_smul _ _ _

theorem six_dim : finrank ℝ V=6 := by simp [V]

omit [Fintype I] in
theorem separated {P : I → Form V} {h : V} (a : UnitAt P c0)
    (m : Function.Injective (fun i => P i h)) (d : i ≠ j) :
    ∃ w : Form V,w c0=0 ∧ w h=1 := by
  have p := sub_ne_zero.mpr (m.ne d)
  refine ⟨(P i h-P j h)⁻¹ • (P i-P j),?_,?_⟩
  · simp [a i,a j]
  simp only [LinearMap.smul_apply,LinearMap.sub_apply,smul_eq_mul]
  exact inv_mul_cancel₀ p

/-- 一个五维点块、所有指定支撑面以及选定的复制方向。 -/
structure Rail (I : Type) [Fintype I] where
  P : I → Form V
  v : Form V
  w : Form V
  h : V
  lines : Finset (Finset I)
  normal : Finset I → V
  k : ℕ
  many : k < Fintype.card I
  large : 6 ≤ k
  unit : UnitAt P c0
  full : Full P
  extreme : ∀ i,Vertex P i
  interp : Spread P 5
  v0 : v c0=0
  w0 : w c0=0
  vh : v h=0
  wh : w h=1
  inject : Function.Injective (fun i => P i h)
  vert : Vertical P v
  generic : ∀ s u,Groups s u → h ∈ flat P s ⊔ flat P u → SumAll P s u
  length : ∀ s ∈ lines,s.card=k
  cover : ∀ i,∃ s ∈ lines,i ∈ s
  lean : ∀ s ∈ lines,0 < v (normal s)
  contact : ∀ s ∈ lines,Touch P s (normal s)
  classify : ∀ s x,Touch P s x → 6 ≤ s.card → x ≠ 0 → s.card=k

def DenseLines (A : Rail I) (δ : ℝ) :=
  ∀ s : Finset I,δ*DHJ.size I ≤ s.card → ∃ t ∈ A.lines,t ⊆ s

theorem parab_vertex {X Y : I → ℝ} {U : I → V} (a : Frame X Y U k δ) (i : I) :
    Vertex (fun j => point (U j)) i := by
  refine ⟨Pi.single 2 1-(2*U i 1) • Pi.single 1 1,fun j d => ?_⟩
  change U i ⬝ᵥ _ < U j ⬝ᵥ _
  simp only [dotProduct_sub,dotProduct_smul,dotProduct_single_one,smul_eq_mul,a.parab]
  have s := sq_pos_of_ne_zero (sub_ne_zero.mpr (a.distinct.ne d))
  change 0 < (U j 1-U i 1)^2 at s
  linarith only [s]

theorem rail (m : 6 ≤ k) (a : 0 < δ) (b : δ ≤ 1/2) :
    ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (A : Rail I),A.k=k ∧ DenseLines A δ := by
  obtain ⟨I,f,n,X,Y,U,g⟩ := frame m a b
  let P := fun i => point (U i)
  let T := univ.filter (fun s : Finset I => s.card=k ∧ WordPlane.CommonLine X Y s)
  have l (s : Finset I) : s ∈ T ↔ s.card=k ∧ WordPlane.CommonLine X Y s := by simp [T]
  have q (s) : ∃ v : V,s ∈ T → v 5=1 ∧ Touch P s v := by
    by_cases p : s ∈ T
    · obtain ⟨v,d,t⟩ := g.support _ ((l s).mp p).2
      exact ⟨v,fun _ => ⟨d,fun i => (t i).1,fun i => (t i).2⟩⟩
    exact ⟨0,fun e => (p e).elim⟩
  choose N j using q
  have unit : UnitAt P c0 := by
    intro i
    change U i ⬝ᵥ Pi.single 0 1=1
    rw [dotProduct_single_one,g.unit]
  have interp : Spread P 5 := fun _ p => g.five p
  obtain ⟨v,d,z,o⟩ := vertical six_dim unit (v:=LinearMap.proj 5)
    (show c0 5=0 by simp [c0]) (T.image N)
  obtain ⟨h,e,r,u⟩ := horizontal interp z
  have c := g.many
  obtain ⟨i,i',_,_,di⟩ := one_lt_card_iff.mp
    (show 1 < (univ : Finset I).card by rw [card_univ];omega)
  obtain ⟨w,t,p⟩ := separated unit r di
  have cov (i) : ∃ s ∈ T,i ∈ s := by
    obtain ⟨s,y,k',t'⟩ := g.cover i
    exact ⟨s,(l s).mpr ⟨k',t'⟩,y⟩
  have pos (s) (m : s ∈ T) : 0 < v (N s) :=
    o _ (mem_image_of_mem N m) (show 0 < N s 5 by rw [(j s m).1];norm_num)
  let A : Rail I := ⟨P,v,w,h,T,N,k,c,m,unit,fun _ f => g.full f,parab_vertex g,interp,d,t,e,p,
    r,z,u,fun s m => ((l s).mp m).1,cov,pos,fun s m => (j s m).2,
    fun _ _ e b w => (g.classify b w (fun i => ⟨e.nonneg i,e.hit i⟩)).1⟩
  refine ⟨I,f,n,A,rfl,fun s y => ?_⟩
  obtain ⟨l',p',v',m'⟩ := g.force s y
  exact ⟨l',(l l').mpr ⟨v',m'⟩,p'⟩

end
end EpsNets3D.Transversals.Copies
