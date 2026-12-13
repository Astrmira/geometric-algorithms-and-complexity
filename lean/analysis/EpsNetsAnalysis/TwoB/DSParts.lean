module

public import EpsNetsAnalysis.TwoB.DSWord

@[expose] public section

namespace EpsNets3D.TwoB.DS
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [LinearOrder X] {S T : Finset X} {f : X → V} {b : X → ℕ} {m : ℕ}

variable {g : X → ℕ}

def Past (S : Finset X) (f : X → V) (g : X → ℕ) (x : X) :=
  ∃ z ∈ S, f z = f x ∧ g z < g x

def Future (S : Finset X) (f : X → V) (g : X → ℕ) (x : X) :=
  ∃ z ∈ S, f z = f x ∧ g x < g z

def locals (S : Finset X) (f : X → V) (g : X → ℕ) :=
  S.filter (fun x => ¬ Past S f g x ∧ ¬ Future S f g x)

def globalSet (S : Finset X) (f : X → V) (g : X → ℕ) :=
  S.filter (fun x => Past S f g x ∨ Future S f g x)

def prefixPart (S : Finset X) (f : X → V) (g : X → ℕ) :=
  S.filter (fun x => ¬ Past S f g x ∧ Future S f g x)

def suffixPart (S : Finset X) (f : X → V) (g : X → ℕ) :=
  S.filter (fun x => Past S f g x ∧ ¬ Future S f g x)

def mid (S : Finset X) (f : X → V) (g : X → ℕ) :=
  S.filter (fun x => Past S f g x ∧ Future S f g x)

def Sorted (S : Finset X) (g : X → ℕ) :=
  ∀ x ∈ S, ∀ y ∈ S, x < y → g x ≤ g y

theorem Sorted.lt (m : Sorted S g) {x y : X} (a : x ∈ S) (b : y ∈ S) (h : g x < g y) :
    x < y := by
  rcases lt_trichotomy x y with l|rfl|l
  · exact l
  · exact False.elim (lt_irrefl _ h)
  · exact False.elim (h.not_ge (m _ b _ a l))

theorem parts (S : Finset X) (f : X → V) (g : X → ℕ) :
    S.card ≤ (locals S f g).card + (prefixPart S f g).card +
      (suffixPart S f g).card + (mid S f g).card := by
  have u : S ⊆ locals S f g ∪ prefixPart S f g ∪ suffixPart S f g ∪ mid S f g := by
    intro x h
    simp only [locals,prefixPart,suffixPart,mid,mem_union,mem_filter,h]
    tauto
  exact (card_le_card u).trans ((card_union_le _ _).trans (Nat.add_le_add_right
    ((card_union_le _ _).trans (Nat.add_le_add_right (card_union_le _ _) _)) _))

omit [LinearOrder X] in
theorem loc_same {x y : X} (a : x ∈ locals S f g) (b : y ∈ S) (h : f y = f x) :
    g y = g x := by
  obtain ⟨_,p,q⟩ := mem_filter.mp a
  exact le_antisymm (le_of_not_gt fun l => q ⟨_,b,h,l⟩)
    (le_of_not_gt fun l => p ⟨_,b,h,l⟩)

omit [LinearOrder X] in
theorem alphabets (S : Finset X) (f : X → V) (g : X → ℕ) :
    ((locals S f g).image f).card + ((globalSet S f g).image f).card ≤ (S.image f).card := by
  rw [← card_union_of_disjoint]
  · exact card_le_card (union_subset (image_subset_image (filter_subset _ _))
      (image_subset_image (filter_subset _ _)))
  · rw [disjoint_left]
    intro v hv hw
    obtain ⟨x,hx,rfl⟩ := mem_image.mp hv
    obtain ⟨y,hy,ey⟩ := mem_image.mp hw
    obtain ⟨u,e⟩ := mem_filter.mp hy
    have eq := loc_same hx u ey
    rcases e with ⟨z,hz,a,d⟩ | ⟨z,hz,a,d⟩
    · exact d.ne ((loc_same hx hz (a.trans ey)).trans eq.symm)
    · exact d.ne (eq.trans (loc_same hx hz (a.trans ey)).symm)

theorem prefix_two (t : Three f S) (r : Sorted S g) : Two f (prefixPart S f g) := by
  intro x hx y hy z hz w hw a b c ne e d
  obtain ⟨u,_,i,hi,fi,gi⟩ := mem_filter.mp hx
  obtain ⟨v,_⟩ := mem_filter.mp hy
  obtain ⟨p,h,_⟩ := mem_filter.mp hz
  obtain ⟨q,h',_⟩ := mem_filter.mp hw
  have gx : g z ≤ g x := le_of_not_gt (fun l => h ⟨x,u,e,l⟩)
  have gy : g w ≤ g y := le_of_not_gt (fun l => h' ⟨y,v,d,l⟩)
  have gwi : g w < g i := (gy.trans ((r _ v _ p b).trans gx)).trans_lt gi
  exact t x u y v z p w q i hi a b c (r.lt q hi gwi) ne e d (e.symm.trans fi.symm)

theorem suffix_two (t : Three f S) (r : Sorted S g) : Two f (suffixPart S f g) := by
  intro x hx y hy z hz w hw a b c ne e d
  obtain ⟨u,_,h⟩ := mem_filter.mp hx
  obtain ⟨v,_,h'⟩ := mem_filter.mp hy
  obtain ⟨p,_⟩ := mem_filter.mp hz
  obtain ⟨q,⟨i,hi,fi,gi⟩,_⟩ := mem_filter.mp hw
  have gx : g z ≤ g x := le_of_not_gt (fun l => h ⟨z,p,e.symm,l⟩)
  have gy : g w ≤ g y := le_of_not_gt (fun l => h' ⟨w,q,d.symm,l⟩)
  have gix : g i < g x := gi.trans_le (gy.trans ((r _ v _ p b).trans gx))
  exact t i hi x u y v z p w q (r.lt hi u gix) a b c
    (fun e' => ne (e'.symm.trans (fi.trans d.symm))) (fi.trans d.symm) e d

theorem mid_one (t : Three f S) (r : Sorted S g) :
    One (fun x => (g x,f x)) (mid S f g) := by
  intro x hx y hy z hz a b ne e
  obtain ⟨u,_⟩ := mem_filter.mp hx
  obtain ⟨v,⟨i,hi,fi,gi⟩,j,hj,fj,gj⟩ := mem_filter.mp hy
  obtain ⟨w,_⟩ := mem_filter.mp hz
  obtain ⟨d,p⟩ := Prod.mk.inj e
  have eq : g x = g y := le_antisymm (r _ u _ v a) ((r _ v _ w b).trans d.ge)
  have i' : g i < g x := gi.trans_le eq.ge
  have j' : g z < g j := d.ge.trans_lt (eq.le.trans_lt gj)
  exact t i hi x u y v z w j hj (r.lt hi u i') a b (r.lt w hj j')
    (fun e' => ne (Prod.ext eq (e'.symm.trans fi))) fi p fj.symm

omit [LinearOrder X] in
theorem representatives {W : Type} [DecidableEq W] (S : Finset X) (d : X → W) :
    ∃ R ⊆ S, Set.InjOn d ↑R ∧ (S.image d).card = R.card := by
  choose p hp he using fun y : ↥(S.image d) => mem_image.mp y.property
  have inj : Function.Injective p := fun i j h =>
    Subtype.ext ((he i).symm.trans ((congrArg d h).trans (he j)))
  refine ⟨univ.image p,?_,?_,by rw [card_image_of_injective _ inj,card_univ,Fintype.card_coe]⟩
  · intro x hx
    obtain ⟨i,_,rfl⟩ := mem_image.mp hx
    exact hp i
  · intro x hx y hy e
    obtain ⟨i,_,rfl⟩ := mem_image.mp hx
    obtain ⟨j,_,rfl⟩ := mem_image.mp hy
    exact congrArg p (Subtype.ext ((he i).symm.trans (e.trans (he j))))

theorem three_parts (h : Blocks f S b m) (t : Three f S) (r : Sorted S g) :
    S.card ≤ (locals S f g).card + 4*((globalSet S f g).image f).card +
      ((mid S f g).image (fun x => (g x,f x))).card + 3*m := by
  have a := bound_two (h.sub (show prefixPart S f g ⊆ S from filter_subset _ _)) (prefix_two t r)
  have a' : prefixPart S f g ⊆ globalSet S f g := by
    intro x hx
    obtain ⟨v,_,w⟩ := mem_filter.mp hx
    exact mem_filter.mpr ⟨v,Or.inr w⟩
  have b' : suffixPart S f g ⊆ globalSet S f g := by
    intro x hx
    obtain ⟨v,w,_⟩ := mem_filter.mp hx
    exact mem_filter.mpr ⟨v,Or.inl w⟩
  have d := bound_two (h.sub (show suffixPart S f g ⊆ S from filter_subset _ _)) (suffix_two t r)
  have b₀ : Blocks (fun x => (g x,f x)) (mid S f g) b m := by
    have z := h.sub (show mid S f g ⊆ S from filter_subset _ _)
    exact ⟨z.mono,z.below,fun x v y w e eq => z.inj x v y w e (Prod.mk.inj eq).2⟩
  have c : (mid S f g).card ≤ ((mid S f g).image (fun x => (g x,f x))).card + m := by
    convert bound_one b₀ (mid_one t r) using 4
  have e := parts S f g
  have v := card_le_card (image_subset_image (f := f) a')
  have w := card_le_card (image_subset_image (f := f) b')
  omega

omit [LinearOrder X] in
theorem mid_sub (S : Finset X) (f : X → V) (g : X → ℕ) : mid S f g ⊆ globalSet S f g := by
  intro x hx
  obtain ⟨u,v,_⟩ := mem_filter.mp hx
  exact mem_filter.mpr ⟨u,Or.inl v⟩

theorem mid_word {q : ℕ} (r : Sorted S g) (a : ∀ x ∈ S, g x < q) :
    ∃ R ⊆ globalSet S f g, Blocks f R g q ∧
      ((mid S f g).image (fun x => (g x,f x))).card = R.card := by
  obtain ⟨R,h,inj,sz⟩ := representatives (mid S f g) (fun x => (g x,f x))
  have s : R ⊆ S := h.trans (filter_subset _ _)
  exact ⟨R,h.trans (mid_sub _ _ _),⟨fun x hx y hy => r x (s hx) y (s hy),
    fun x hx => a x (s hx),fun _ hx _ hy u v => inj hx hy (Prod.ext u v)⟩,sz⟩

omit [LinearOrder X] in
theorem mid_none (f : X → V) (a : ∀ x ∈ S, g x < 2) :
    mid S f g = ∅ := by
  apply eq_empty_iff_forall_notMem.mpr
  intro x hx
  obtain ⟨_,⟨i,_,_,e⟩,j,hj,_,d⟩ := mem_filter.mp hx
  have := a _ hj
  omega


end
end EpsNets3D.TwoB.DS
